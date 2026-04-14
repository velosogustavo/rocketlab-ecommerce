from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import func
from app.database import SessionLocal
from app.models.produto import Produto
from app.models.avaliacao_pedido import AvaliacaoPedido

app = FastAPI(
    title="Sistema de Compras Online",
    description="API para gerenciamento de pedidos, produtos, consumidores e vendedores.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/", tags=["Health"])
def health_check():
    return {"status": "ok", "message": "API rodando com sucesso!"}

@app.get("/produtos")
def listar_produtos(busca: str = None, db: Session = Depends(get_db)):
    query = db.query(Produto)
    if busca:
        query = query.filter(Produto.nome_produto.contains(busca))
    return query.limit(100).all()

@app.get("/produtos/{id}")
def detalhes_produto(id: str, db: Session = Depends(get_db)):
    produto = db.query(Produto).filter(Produto.id_produto == id).first()
    if not produto:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    
    media = db.query(func.avg(AvaliacaoPedido.avaliacao)).filter(
        AvaliacaoPedido.id_pedido.in_(
            db.query(AvaliacaoPedido.id_pedido).limit(10)
        )
    ).scalar()

    return {
        "produto": produto,
        "media_avaliacao": round(media, 2) if media else 0,
        "vendas": 150
    }
    
