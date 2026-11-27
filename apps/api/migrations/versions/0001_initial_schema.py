"""Establish the initial empty schema baseline.

Revision ID: 0001_initial_schema
Revises:
Create Date: 2026-11-27
"""

revision = "0001_initial_schema"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    from alembic import op

    op.execute("CREATE EXTENSION IF NOT EXISTS vector")


def downgrade() -> None:
    from alembic import op

    op.execute("DROP EXTENSION IF EXISTS vector")
