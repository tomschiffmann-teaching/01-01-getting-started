// =============================================================
//  Datenbank-Models mit Sequelize
// =============================================================
//
//  Hier ist das Schema der Datenbank definiert, KEIN SQL nötig:
//    - Benutzer  -> Tabelle "benutzer"
//    - Session   -> Tabelle "sessions" (eine Zeile pro angemeldetem Browser)
//
//  Angelegt werden die Tabellen vom Seed-Skript (db/seed.ts) mit sequelize.sync().
//  Nur auf dem Server benutzen (Route Handler, Server Components)!
// =============================================================

import pg from "pg";
import {
  DataTypes,
  Model,
  Sequelize,
  type CreationOptional,
  type ForeignKey,
  type InferAttributes,
  type InferCreationAttributes,
  type NonAttribute,
} from "sequelize";

// Standardwert passt zu compose.yaml. Andere Datenbank: DATABASE_URL setzen.
const DATABASE_URL =
  process.env.DATABASE_URL || "postgres://webapp:geheim123@localhost:5437/webapp";

// Im Entwicklungsmodus lädt Next.js Dateien bei jeder Änderung neu.
// Die Verbindung merken wir uns global, damit nicht jedes Mal eine neue entsteht.
const globalFuerDb = globalThis as unknown as { sequelize?: Sequelize };

export const sequelize =
  globalFuerDb.sequelize ??
  new Sequelize(DATABASE_URL, {
    dialect: "postgres",
    dialectModule: pg, // Next.js findet den Postgres-Treiber sonst nicht
    logging: false, // auf console.log stellen, um das erzeugte SQL zu sehen
  });

if (process.env.NODE_ENV !== "production") {
  globalFuerDb.sequelize = sequelize;
}

// ----- Benutzer ----------------------------------------------------------------

export class Benutzer extends Model<InferAttributes<Benutzer>, InferCreationAttributes<Benutzer>> {
  declare id: CreationOptional<number>;
  declare username: string;
  declare passwortHash: string; // bcrypt-Hash, NIE das Klartext-Passwort
  declare anzeigename: string;
}

Benutzer.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    username: { type: DataTypes.STRING, allowNull: false, unique: true },
    passwortHash: { type: DataTypes.STRING, allowNull: false },
    anzeigename: { type: DataTypes.STRING, allowNull: false },
  },
  {
    sequelize,
    tableName: "benutzer",
    underscored: true, // passwortHash -> Spalte passwort_hash, createdAt -> created_at
  },
);

// ----- Session -----------------------------------------------------------------

export class Session extends Model<InferAttributes<Session>, InferCreationAttributes<Session>> {
  declare id: CreationOptional<string>; // UUID, steht im Cookie "session"
  declare benutzerId: ForeignKey<Benutzer["id"]>;
  declare benutzer?: NonAttribute<Benutzer>;
}

Session.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  },
  {
    sequelize,
    tableName: "sessions",
    underscored: true,
  },
);

// ----- Beziehungen -------------------------------------------------------------
// Ein Benutzer kann mehrere Sessions haben (z. B. Laptop und Handy).
// Wird der Benutzer gelöscht, verschwinden auch seine Sessions.
Benutzer.hasMany(Session, { foreignKey: { name: "benutzerId", allowNull: false }, onDelete: "CASCADE" });
Session.belongsTo(Benutzer, { foreignKey: { name: "benutzerId", allowNull: false }, as: "benutzer" });
