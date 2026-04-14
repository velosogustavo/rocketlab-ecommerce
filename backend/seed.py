import pandas as pd
import numpy as np
from app.database import SessionLocal
from app.models.produto import Produto

def seed():
    db = SessionLocal()
    try:
        print("Carregando produtos...")
        df_prod = pd.read_csv("data/dim_produtos.csv")
        
        df_prod['categoria_produto'] = df_prod['categoria_produto'].fillna('Outros')
        df_prod = df_prod.dropna(subset=['id_produto']) 

        for _, row in df_prod.head(1000).iterrows():
            p = Produto(
                id_produto=str(row['id_produto']),
                nome_produto=str(row['nome_produto']),
                categoria_produto=str(row['categoria_produto']),
                peso_produto_gramas=float(row['peso_produto_gramas']) if pd.notnull(row['peso_produto_gramas']) else 0,
                comprimento_centimetros=float(row['comprimento_centimetros']) if pd.notnull(row['comprimento_centimetros']) else 0,
                altura_centimetros=float(row['altura_centimetros']) if pd.notnull(row['altura_centimetros']) else 0,
                largura_centimetros=float(row['largura_centimetros']) if pd.notnull(row['largura_centimetros']) else 0
            )
            db.merge(p)
        
        db.commit()
        print("Sucesso! Produtos carregados sem erros de restrição.")

    except Exception as e:
        print(f"Erro: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed()