package exercicio02;

public class Carro extends Veiculo {
    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    @Override
    public double calcularImposto() {
        double imposto = getPrecoBase() * 0.05;
        if (temArCondicionado) {
            imposto += 200.0;
        }
        return imposto;
    }
}
