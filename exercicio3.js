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
    const [valorCompra, setValorCompra] = React.useState("");

    const [valorOriginal, setValorOriginal] = React.useState("");
    const [percentual, setPercentual] = React.useState("");
    const [economia, setEconomia] = React.useState("");
    const [valorFinal, setValorFinal] = React.useState("");

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>


                <Text style={css.titulo}>App de Descontos</Text>

                <TextInput
                    onChangeText={setValorCompra}
                    value={valorCompra}
                    placeholder="Valor total da compra (R$)"
                    keyboardType="numeric"
                    style={css.input}
                />

                <Pressable
                    style={css.botao}
                    onPress={() => {
                        const compra = Number(valorCompra);
                        let percDesconto = 0;

                        if (compra > 500) {
                            percDesconto = 15;
                        } else if (compra > 300) {
                            percDesconto = 10;
                        } else if (compra > 100) {
                            percDesconto = 5;
                        } else {
                            percDesconto = 0;
                        }

                        const valorEconomizado = compra * (percDesconto / 100);
                        const totalFinal = compra - valorEconomizado;

                        setValorOriginal(compra);
                        setPercentual(percDesconto);
                        setEconomia(valorEconomizado);
                        setValorFinal(totalFinal);
                    }}
                >
                    <Text style={css.textoBotao}>Calcular</Text>
                </Pressable>

                {valorFinal !== "" && (
                    <View style={css.resultado}>
                        <Text style={css.textoResultado}>
                            Valor Original: R$ {Number(valorOriginal).toFixed(2)}
                        </Text>

                        <Text style={css.textoResultado}>
                            Desconto Aplicado: {percentual}%
                        </Text>

                        <Text style={css.textoResultado}>
                            Economia: R$ {Number(economia).toFixed(2)}
                        </Text>

                        <Text style={[css.textoResultado, { fontWeight: 'bold' }]}>
                            Valor Final: R$ {Number(valorFinal).toFixed(2)}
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
        backgroundColor: "#FCE7F3",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    caixa: {
        backgroundColor: "#FFFFFF",
        width: "90%",
        maxWidth: 400,
        padding: 28,
        borderRadius: 24,
        alignItems: "center",

        elevation: 8,

        shadowColor: "#BE185D",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 8,
    },

    imagem: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 15,
    },

    titulo: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#9D174D",
        marginBottom: 25,
        textAlign: "center",
    },

    input: {
        width: "100%",
        height: 52,
        backgroundColor: "#FFF1F7",
        borderWidth: 1.5,
        borderColor: "#F9A8D4",
        borderRadius: 12,
        paddingHorizontal: 15,
        fontSize: 16,
        color: "#831843",
        marginBottom: 15,
    },

    botao: {
        width: "100%",
        backgroundColor: "#EC4899",
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 5,
        elevation: 3,
    },

    textoBotao: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "bold",
    },

    resultado: {
        width: "100%",
        backgroundColor: "#FDF2F8",
        borderWidth: 1,
        borderColor: "#FBCFE8",
        padding: 18,
        borderRadius: 14,
        marginTop: 22,
    },

    textoResultado: {
        fontSize: 16,
        color: "#9D174D",
        marginBottom: 10,
        lineHeight: 22,
    },
});