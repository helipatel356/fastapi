import html
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator


class TaskBase(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    description: str = Field(default="", max_length=2000)

    @field_validator("title", "description")
    @classmethod
    def sanitize_text(cls, value: str) -> str:
        clean = html.escape(value.strip())
        if not clean and value != "":
            raise ValueError("Field cannot be empty")
        return clean


class TaskCreate(TaskBase):
    pass


class TaskUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=255)
    description: str | None = Field(default=None, max_length=2000)

    @field_validator("title", "description")
    @classmethod
    def sanitize_optional_text(cls, value: str | None) -> str | None:
        if value is None:
            return None
        clean = html.escape(value.strip())
        if not clean:
            raise ValueError("Field cannot be empty")
        return clean


class TaskOut(BaseModel):
    id: int
    title: str
    description: str
    owner_id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
