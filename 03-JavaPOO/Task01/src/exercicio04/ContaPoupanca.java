package exercicio04;

public class ContaPoupanca extends ContaBancaria{

    public ContaPoupanca(String titular, int numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    public void renderRendimento(double taxa) {
        if (taxa > 0) {
            double rendimento = getSaldo() * taxa;
            depositar(rendimento);
        }
    }
}
