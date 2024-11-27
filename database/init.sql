CREATE TABLE votes (
    name VARCHAR(50) PRIMARY KEY,
    vote_count INT NOT NULL  DEFAULT 0,
    last_vote TIMESTAMP
);

INSERT INTO votes (name, vote_count, last_vote) VALUES ('Cats', 0, '2024-10-10 00:00:00');
INSERT INTO votes (name, vote_count, last_vote) VALUES ('Dogs', 0, '2024-10-10 00:00:00');