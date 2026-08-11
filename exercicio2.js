import {
    View,
    StyleSheet,
    TextInput,
    Text,
    Pressable,
    Image,
} from "react-native";

import React from "react";

export default function App() {
    const [salarioBase, setSalarioBase] = React.useState("");
    const [horasExtras, setHorasExtras] = React.useState("");
    const [valorHoraExtra, setValorHoraExtra] = React.useState("");

    const [salarioBruto, setSalarioBruto] = React.useState("");
    const [valorTotalExtras, setValorTotalExtras] = React.useState("");
    const [desconto, setDesconto] = React.useState("");
    const [salarioFinal, setSalarioFinal] = React.useState("");

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>


                <Text style={css.titulo}>Simulador de Salário</Text>

                <TextInput
                    onChangeText={setSalarioBase}
                    value={salarioBase}
                    placeholder="Salário base (R$)"
                    keyboardType="numeric"
                    style={css.input}
                />

                <TextInput
                    onChangeText={setHorasExtras}
                    value={horasExtras}
                    placeholder="Quantidade de horas extras"
                    keyboardType="numeric"
                    style={css.input}
                />

                <TextInput
                    onChangeText={setValorHoraExtra}
                    value={valorHoraExtra}
                    placeholder="Valor por hora extra (R$)"
                    keyboardType="numeric"
                    style={css.input}
                />

                <Pressable
                    style={css.botao}
                    onPress={() => {
                        const base = Number(salarioBase);
                        const horas = Number(horasExtras);
                        const valorHora = Number(valorHoraExtra);


                        const totalExtras = horas * valorHora;
                        const bruto = base + totalExtras;

                        let imposto = 0;

                        if (bruto > 5000) {
                            imposto = bruto * 0.10;
                        }

                        const liquido = bruto - imposto;


                        setValorTotalExtras(totalExtras);
                        setSalarioBruto(bruto);
                        setDesconto(imposto);
                        setSalarioFinal(liquido);
                    }}
                >
                    <Text style={css.textoBotao}>Calcular Salário</Text>
                </Pressable>


                {salarioFinal !== "" && (
                    <View style={css.resultado}>
                        <Text style={css.textoResultado}>
                            Salário Bruto: R$ {Number(salarioBruto).toFixed(2)}
                        </Text>

                        <Text style={css.textoResultado}>
                            Total Horas Extras: R$ {Number(valorTotalExtras).toFixed(2)}
                        </Text>

                        <Text style={css.textoResultado}>
                            Desconto (Imposto): R$ {Number(desconto).toFixed(2)}
                        </Text>

                        <Text style={[css.textoResultado, { fontWeight: 'bold' }]}>
                            Salário Final: R$ {Number(salarioFinal).toFixed(2)}
                        </Text>
                    </View>
                )}
            </View>
        </View>
    );
}


const css = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: "#dbeafe",
        justifyContent: "center",
        alignItems: "center",
    },

    caixa: {
        backgroundColor: "#ffffff",
        width: "88%",
        padding: 25,
        borderRadius: 20,
        alignItems: "center",
    },

    imagem: {
        width: 130,
        height: 90,
        borderRadius: 15,
        marginBottom: 15,
    },

    titulo: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#1e3a5f",
        marginBottom: 5,
    },

    input: {
        width: "100%",
        backgroundColor: "#f1f5f9",
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 10,
        padding: 12,
        marginBottom: 12,
        fontSize: 16,
    },

    botao: {
        backgroundColor: "#2563eb",
        width: "100%",
        padding: 14,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 8,
    },

    textoBotao: {
        color: "#ffffff",
        fontSize: 17,
        fontWeight: "bold",
    },

    resultado: {
        backgroundColor: "#eff6ff",
        width: "100%",
        padding: 15,
        borderRadius: 10,
        marginTop: 20,
    },

    textoResultado: {
        fontSize: 16,
        color: "#1e3a5f",
        marginBottom: 7,
    },
});