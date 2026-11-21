import os
from pathlib import Path
import psycopg
from psycopg.rows import dict_row
from dotenv import load_dotenv

<<<<<<< HEAD
load_detenv()
=======
load_dotenv()
>>>>>>> 87ebc3cf25fa3e6bd0569b805a178392fad5753b
DATABASE_URL = os.getenv("DATABASE_URL")

def get_connection():
    if not DATABASE_URL:
<<<<<<< HEAD
        raise RuntimeError("Falta la variabe DATABASE_URL en el archivo .env ")
    return psycopg.connect(DATABASE_URL, row_factory=dict_row)

def init_db():
    schema_path = Path(__file__).parent /"schema.sql"
    sql =schema_path.read_bytes_text(encoding="utf-8")
=======
        raise RuntimeError("Falta la variable DATABASE_URL en el archivo .env")
    return psycopg.connect(DATABASE_URL, row_factory=dict_row)

def init_db():
    schema_path = Path(__file__).parent / "schema.sql"
    sql = schema_path.read_text(encoding="utf-8")
>>>>>>> 87ebc3cf25fa3e6bd0569b805a178392fad5753b
    with get_connection() as conn:
        with conn.cursor() as cur:
            cur.execute(sql)
            conn.commit()
<<<<<<< HEAD
            print("Base de datos iniacializada correctamente.")
            
=======
            print("Base de datos inicializada correctamente.")

if __name__ == "__main__":
    init_db()
>>>>>>> 87ebc3cf25fa3e6bd0569b805a178392fad5753b

