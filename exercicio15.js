import {
    View,
    StyleSheet,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function Exe15() {
    const [dado1, setDado1] = React.useState(0);
    const [dado2, setDado2] = React.useState(0);
    const [soma, setSoma] = React.useState(0);
    const [mensagem, setMensagem] = React.useState("");
    const [maiorSoma, setMaiorSoma] = React.useState(0);
    const [jogado, setJogado] = React.useState(false);

    const rolarDados = () => {
        const valor1 = Math.floor(Math.random() * 6) + 1;
        const valor2 = Math.floor(Math.random() * 6) + 1;
        const total = valor1 + valor2;

        setDado1(valor1);
        setDado2(valor2);
        setSoma(total);

        if (valor1 === valor2) {
            setMensagem("Você tirou uma dupla!");
        } else if (total > 8) {
            setMensagem("Pontuação alta!");
        } else {
            setMensagem("Tente novamente!");
        }

        if (total > maiorSoma) {
            setMaiorSoma(total);
        }

        setJogado(true);
    };

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>
                <Text style={css.titulo}>Jogo de Dados</Text>

                {jogado && (
                    <>
                        <View style={css.containerDados}>
                            <View style={css.dado}>
                                <Text style={css.textoDado}>{dado1}</Text>
                            </View>
                            <View style={css.dado}>
                                <Text style={css.textoDado}>{dado2}</Text>
                            </View>
                        </View>

                        <View style={css.resultado}>
                            <Text style={css.textoSoma}>Soma: {soma}</Text>
                            <Text style={css.textoMensagem}>{mensagem}</Text>
                        </View>
                    </>
                )}

                <Pressable style={css.botao} onPress={rolarDados}>
                    <Text style={css.textoBotao}>Jogar Dados</Text>
                </Pressable>

                {jogado && (
                    <View style={css.recordeContainer}>
                        <Text style={css.textoRecorde}>Maior soma alcançada: {maiorSoma}</Text>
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

    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#5f1e4d",
        marginBottom: 20,
    },

    containerDados: {
        flexDirection: "row",
        justifyContent: "center",
        width: "100%",
        marginBottom: 20,
        gap: 20,
    },

    dado: {
        backgroundColor: "#f1f5f9",
        borderWidth: 2,
        borderColor: "#cbd5e1",
        width: 80,
        height: 80,
        borderRadius: 15,
        justifyContent: "center",
        alignItems: "center",
    },

    textoDado: {
        fontSize: 40,
        fontWeight: "bold",
        color: "#e667b9",
    },

    resultado: {
        backgroundColor: "#eff6ff",
        width: "100%",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 20,
    },

    textoSoma: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#f33ab2",
        marginBottom: 5,
    },

    textoMensagem: {
        fontSize: 16,
        color: "#60c8b8",
        fontWeight: "bold",
    },

    botao: {
        backgroundColor: "#5f1e4d",
        width: "100%",
        padding: 14,
        borderRadius: 10,
        alignItems: "center",
    },

    textoBotao: {
        color: "#ffffff",
        fontSize: 17,
        fontWeight: "bold",
    },

    recordeContainer: {
        marginTop: 20,
        paddingTop: 15,
        borderTopWidth: 1,
        borderColor: "#cbd5e1",
        width: "100%",
        alignItems: "center",
    },

    textoRecorde: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#f33ab2",
    },
});