import fs from 'fs'
import path from 'path'
import { DatabaseSync } from 'node:sqlite'
import { config } from '../config/config.js'

fs.mkdirSync(path.dirname(config.databasePath), { recursive: true })

export const database = new DatabaseSync(config.databasePath)

database.exec(`
CREATE TABLE IF NOT EXISTS cases (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    setting TEXT,
    briefing TEXT,
    truth_json TEXT,
    status TEXT
);

CREATE TABLE IF NOT EXISTS suspects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER,
    name TEXT,
    description TEXT,
    persona TEXT,
    knowledge_json TEXT,
    secrets_json TEXT,
    cover_story TEXT,
    stress INTEGER,
    cracked INTEGER
);

CREATE TABLE IF NOT EXISTS locations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER,
    name TEXT,
    description TEXT
);

CREATE TABLE IF NOT EXISTS evidence (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER,
    location_id INTEGER,
    description TEXT,
    found INTEGER
);

CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER,
    suspect_id INTEGER,
    role TEXT,
    content TEXT
);

CREATE TABLE IF NOT EXISTS claims (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER,
    suspect_id INTEGER,
    message_id INTEGER,
    claim_text TEXT
);

CREATE TABLE IF NOT EXISTS accusations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER,
    suspect_id INTEGER,
    motive TEXT,
    method TEXT,
    correct INTEGER
);

CREATE TABLE IF NOT EXISTS confrontations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    case_id INTEGER,
    suspect_id INTEGER,
    evidence_id INTEGER,
    claim_id INTEGER,
    contradicts INTEGER
);
`)
