import {
    View,
    StyleSheet,
    TextInput,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function App() {
    const [quantidadeInicial, setQuantidadeInicial] = React.useState("");
    const [estoque, setEstoque] = React.useState(null);

    const cadastrarEstoque = () => {
        const quantidade = Number(quantidadeInicial);

        if (quantidade >= 0) {
            setEstoque(quantidade);
        }
    };

    const adicionar = () => {
        setEstoque(estoque + 1);
    };

    const retirar = () => {
        if (estoque > 0) {
            setEstoque(estoque - 1);
        }
    };

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>
                <Text style={css.titulo}>Controle de Estoque</Text>

                {estoque === null ? (
                    <>
                        <TextInput
                            onChangeText={setQuantidadeInicial}
                            value={quantidadeInicial}
                            placeholder="Quantidade inicial"
                            keyboardType="numeric"
                            style={css.input}
                        />

                        <Pressable style={css.botao} onPress={cadastrarEstoque}>
                            <Text style={css.textoBotao}>Cadastrar Estoque</Text>
                        </Pressable>
                    </>
                ) : (
                    <>
                        <View style={css.resultado}>
                            <Text style={css.textoEstoque}>Estoque atual</Text>

                            <Text style={css.quantidade}>{estoque}</Text>

                            {estoque <= 5 && (
                                <Text style={css.alerta}>Estoque baixo!</Text>
                            )}
                        </View>

                        <View style={css.controles}>
                            <Pressable style={css.btnMenos} onPress={retirar}>
                                <Text style={css.txtBtn}>-</Text>
                            </Pressable>

                            <Pressable style={css.btnMais} onPress={adicionar}>
                                <Text style={css.txtBtn}>+</Text>
                            </Pressable>
                        </View>
                    </>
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
    },

    caixa: {
        backgroundColor: "#FFFFFF",
        width: "88%",
        padding: 25,
        borderRadius: 20,
        alignItems: "center",
    },

    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#9D174D",
        marginBottom: 20,
    },

    input: {
        width: "100%",
        backgroundColor: "#FDF2F8",
        borderWidth: 1,
        borderColor: "#F9A8D4",
        borderRadius: 10,
        padding: 12,
        marginBottom: 12,
        fontSize: 16,
        color: "#831843",
    },

    botao: {
        backgroundColor: "#EC4899",
        width: "100%",
        padding: 14,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 8,
    },

    textoBotao: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "bold",
    },

    resultado: {
        backgroundColor: "#FDF2F8",
        width: "100%",
        padding: 20,
        borderRadius: 10,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#FBCFE8",
    },

    textoEstoque: {
        fontSize: 17,
        color: "#9D174D",
        fontWeight: "bold",
    },

    quantidade: {
        fontSize: 40,
        fontWeight: "bold",
        color: "#EC4899",
        marginVertical: 10,
    },

    alerta: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#DC2626",
        marginTop: 5,
    },

    controles: {
        flexDirection: "row",
        marginTop: 20,
        gap: 20,
    },

    btnMenos: {
        backgroundColor: "#F9A8D4",
        width: 55,
        height: 45,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },

    btnMais: {
        backgroundColor: "#EC4899",
        width: 55,
        height: 45,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },

    txtBtn: {
        color: "#FFFFFF",
        fontSize: 24,
        fontWeight: "bold",
    },
});