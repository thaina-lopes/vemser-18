package exercicio01;

public class ProdutoDigital extends Produto  {
    private double tamanhoArquivoMB;
    private double taxaPorMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB, double taxaPorMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
        this.taxaPorMB = taxaPorMB;
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    public double getTaxaPorMB() {
        return taxaPorMB;
    }

    @Override
    public double calcularPrecoFinal() {
        double taxaArmazenamento = tamanhoArquivoMB * taxaPorMB;
        return getPrecoBase() + taxaArmazenamento;
    }
}
