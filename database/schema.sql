-- WebVerse relational schema (PostgreSQL)
-- MongoDB is used for the document-catalog model; this schema demonstrates
-- relational storage for users, learning paths and progress tracking.

CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  display_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS technologies (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(30) NOT NULL CHECK (category IN ('Frontend','Backend','Database','Tools')),
  difficulty SMALLINT NOT NULL CHECK (difficulty BETWEEN 1 AND 5),
  description TEXT NOT NULL,
  learning_order INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS learning_paths (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(160) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS learning_path_items (
  path_id BIGINT NOT NULL REFERENCES learning_paths(id) ON DELETE CASCADE,
  technology_id VARCHAR(64) NOT NULL REFERENCES technologies(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  PRIMARY KEY (path_id, technology_id),
  UNIQUE (path_id, position)
);

INSERT INTO technologies (id, name, category, difficulty, description, learning_order) VALUES
('html','HTML','Frontend',1,'ساختار صفحات وب',1),
('css','CSS','Frontend',2,'ظاهر و استایل صفحات',2),
('javascript','JavaScript','Frontend',3,'منطق و تعامل صفحات',3),
('react','React','Frontend',4,'ساخت رابط کاربری کامپوننتی',4),
('node','Node.js','Backend',3,'اجرای JavaScript در سرور',5),
('sql','SQL','Database',3,'مدیریت داده رابطه‌ای',6),
('mongodb','MongoDB','Database',3,'مدیریت داده سندمحور',7)
ON CONFLICT (id) DO NOTHING;
