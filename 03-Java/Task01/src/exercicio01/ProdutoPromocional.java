package exercicio01;

public class ProdutoPromocional extends Produto {
    private double descontoPercentual;

    public ProdutoPromocional(String nome, double precoBase, double descontoPercentual) {
        super(nome, precoBase);
        this.descontoPercentual = descontoPercentual;
    }

    public double getDescontoPercentual() {
        return descontoPercentual;
    }

    @Override
    public double calcularPrecoFinal() {
        double desconto = getPrecoBase() * (descontoPercentual / 100.0);
        return getPrecoBase() - desconto;
    }
}
