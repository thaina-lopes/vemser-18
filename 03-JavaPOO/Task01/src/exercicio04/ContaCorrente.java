package exercicio04;

public class ContaCorrente extends ContaBancaria {
    private double limite;

    public ContaCorrente(String titular, int numeroConta, double saldo, double limite) {
        super(titular, numeroConta, saldo);
        this.limite = limite;
    }

    public double getLimite() {
        return limite;
    }

    @Override
    public void sacar(double valor) {
        if (valor > 0 && valor <= (getSaldo() + limite)) {
            if (valor <= getSaldo()) {
                super.sacar(valor);
            } else {
                double saldoAtual = getSaldo();
                super.sacar(saldoAtual);
                double quantoFaltou = valor - saldoAtual;
                depositar(-quantoFaltou);
            }
        }
    }
}