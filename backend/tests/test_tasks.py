from tests.conftest import register_and_login


def auth_headers(access_token: str) -> dict:
    return {"Authorization": f"Bearer {access_token}"}


def test_user_can_crud_own_task_except_delete(client):
    tokens = register_and_login(client, "owner@example.com", "password123")
    headers = auth_headers(tokens["access_token"])

    created = client.post(
        "/api/v1/tasks",
        json={"title": "My Task", "description": "Do work"},
        headers=headers,
    )
    assert created.status_code == 201
    task_id = created.json()["id"]

    listed = client.get("/api/v1/tasks", headers=headers)
    assert listed.status_code == 200
    assert len(listed.json()) == 1

    updated = client.put(
        f"/api/v1/tasks/{task_id}",
        json={"title": "Updated Title"},
        headers=headers,
    )
    assert updated.status_code == 200
    assert updated.json()["title"] == "Updated Title"

    deleted = client.delete(f"/api/v1/tasks/{task_id}", headers=headers)
    assert deleted.status_code == 403


def test_admin_can_delete_any_task(client):
    user_tokens = register_and_login(client, "member@example.com", "password123", role="user")
    admin_tokens = register_and_login(client, "admin@example.com", "password123", role="admin")

    user_headers = auth_headers(user_tokens["access_token"])
    admin_headers = auth_headers(admin_tokens["access_token"])

    created = client.post(
        "/api/v1/tasks",
        json={"title": "Delete me", "description": "Temp"},
        headers=user_headers,
    )
    task_id = created.json()["id"]

    deleted = client.delete(f"/api/v1/tasks/{task_id}", headers=admin_headers)
    assert deleted.status_code == 204


def test_user_cannot_access_other_users_task(client):
    user1_tokens = register_and_login(client, "u1@example.com", "password123", role="user")
    user2_tokens = register_and_login(client, "u2@example.com", "password123", role="user")

    user1_headers = auth_headers(user1_tokens["access_token"])
    user2_headers = auth_headers(user2_tokens["access_token"])

    created = client.post(
        "/api/v1/tasks",
        json={"title": "Private", "description": "Only owner can view"},
        headers=user1_headers,
    )
    task_id = created.json()["id"]

    fetched = client.get(f"/api/v1/tasks/{task_id}", headers=user2_headers)
    assert fetched.status_code == 403
