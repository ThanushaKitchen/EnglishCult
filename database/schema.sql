CREATE TABLE inquiries (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  inquiry_type ENUM('consultation', 'college') NOT NULL,
  name VARCHAR(160) NOT NULL,
  email VARCHAR(254) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  service VARCHAR(160) NOT NULL,
  learning_mode VARCHAR(80) NOT NULL,
  message TEXT NOT NULL,
  contact_person VARCHAR(160) NULL,
  student_count INT UNSIGNED NULL,
  expected_start_date DATE NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  INDEX inquiries_email_idx (email),
  INDEX inquiries_created_at_idx (created_at)
);

CREATE TABLE newsletter_subscribers (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  email VARCHAR(254) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY newsletter_email_unique (email)
);
