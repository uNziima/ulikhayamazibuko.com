-- Enquiries sent from the site's message form.
-- Only what's needed to reply is kept: no IP address, no tracking data.
CREATE TABLE enquiries (
  id          TEXT PRIMARY KEY,                -- random UUID
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  name        TEXT NOT NULL,
  reply_to    TEXT NOT NULL,                   -- email address or phone number
  reply_kind  TEXT NOT NULL CHECK (reply_kind IN ('email', 'phone')),
  topic       TEXT NOT NULL,                   -- e.g. "Professional package", "General"
  message     TEXT NOT NULL,
  page        TEXT NOT NULL,                   -- the page it was sent from
  status      TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'replied', 'won', 'lost', 'spam'))
);

CREATE INDEX idx_enquiries_created ON enquiries (created_at DESC);
CREATE INDEX idx_enquiries_status ON enquiries (status);
