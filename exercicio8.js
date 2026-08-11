import {
    View,
    StyleSheet,
    TextInput,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function App() {
    const [nome1, setNome1] = React.useState("São Paulo");
    const [gols1, setGols1] = React.useState(0);
    const [cartoes1, setCartoes1] = React.useState(0);

    const [nome2, setNome2] = React.useState("Palmeiras");
    const [gols2, setGols2] = React.useState(0);
    const [cartoes2, setCartoes2] = React.useState(0);

    let status = "Partida empatada";

    if (gols1 > gols2) {
        status = `${nome1 || "Time 1"} está vencendo!`;
    } else if (gols2 > gols1) {
        status = `${nome2 || "Time 2"} está vencendo!`;
    }

    const subtrair = (valor, setFuncao) => {
        if (valor > 0) {
            setFuncao(valor - 1);
        }
    };

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>
                <Text style={css.titulo}>Placar do Jogo</Text>

                <View style={css.placarContainer}>
                    <View style={css.time}>

                        <TextInput
                            onChangeText={setNome1}
                            value={nome1}
                            style={css.input}
                            textAlign="center"
                        />

                        <Text style={css.label}>Gols</Text>
                        <View style={css.controles}>
                            <Pressable style={css.btnMenos} onPress={() => subtrair(gols1, setGols1)}>
                                <Text style={css.txtBtn}>-</Text>
                            </Pressable>
                            <Text style={css.txtValor}>{gols1}</Text>
                            <Pressable style={css.btnMais} onPress={() => setGols1(gols1 + 1)}>
                                <Text style={css.txtBtn}>+</Text>
                            </Pressable>
                        </View>

                        <Text style={css.labelCartao}>Cartões</Text>
                        <View style={css.controles}>
                            <Pressable style={css.btnMenos} onPress={() => subtrair(cartoes1, setCartoes1)}>
                                <Text style={css.txtBtn}>-</Text>
                            </Pressable>
                            <Text style={css.txtValor}>{cartoes1}</Text>
                            <Pressable style={css.btnMaisCartao} onPress={() => setCartoes1(cartoes1 + 1)}>
                                <Text style={css.txtBtn}>+</Text>
                            </Pressable>
                        </View>
                    </View>

                    <View style={css.divisoria}>
                        <Text style={css.txtVs}>X</Text>
                    </View>

                    <View style={css.time}>

                        <TextInput
                            onChangeText={setNome2}
                            value={nome2}
                            style={css.input}
                            textAlign="center"
                        />

                        <Text style={css.label}>Gols</Text>
                        <View style={css.controles}>
                            <Pressable style={css.btnMenos} onPress={() => subtrair(gols2, setGols2)}>
                                <Text style={css.txtBtn}>-</Text>
                            </Pressable>
                            <Text style={css.txtValor}>{gols2}</Text>
                            <Pressable style={css.btnMais} onPress={() => setGols2(gols2 + 1)}>
                                <Text style={css.txtBtn}>+</Text>
                            </Pressable>
                        </View>

                        <Text style={css.labelCartao}> Cartões</Text>
                        <View style={css.controles}>
                            <Pressable style={css.btnMenos} onPress={() => subtrair(cartoes2, setCartoes2)}>
                                <Text style={css.txtBtn}>-</Text>
                            </Pressable>
                            <Text style={css.txtValor}>{cartoes2}</Text>
                            <Pressable style={css.btnMaisCartao} onPress={() => setCartoes2(cartoes2 + 1)}>
                                <Text style={css.txtBtn}>+</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>

                <View style={css.resultado}>
                    <Text style={css.textoResultado}>{status}</Text>
                </View>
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
        backgroundColor: "#ffffff",
        width: "95%",
        padding: 20,
        borderRadius: 20,
        alignItems: "center",
    },

    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#9D174D",
        marginBottom: 20,
    },

    placarContainer: {
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-between",
        alignItems: "center",
    },

    time: {
        width: "42%",
        alignItems: "center",
    },

    escudo: {
        width: 60,
        height: 60,
        marginBottom: 10,
    },

    input: {
        width: "100%",
        backgroundColor: "#FDF2F8",
        borderWidth: 1,
        borderColor: "#F9A8D4",
        borderRadius: 8,
        padding: 8,
        marginBottom: 15,
        fontSize: 14,
        fontWeight: "bold",
        color: "#9D174D",
    },

    label: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#9D174D",
        marginBottom: 5,
    },

    labelCartao: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#CA8A04",
        marginTop: 15,
        marginBottom: 5,
    },

    controles: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
    },

    btnMenos: {
        backgroundColor: "#F9A8D4",
        width: 30,
        height: 30,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },

    btnMais: {
        backgroundColor: "#EC4899",
        width: 30,
        height: 30,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },

    btnMaisCartao: {
        backgroundColor: "#EAB308",
        width: 30,
        height: 30,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },

    txtBtn: {
        color: "#ffffff",
        fontSize: 18,
        fontWeight: "bold",
    },

    txtValor: {
        fontSize: 18,
        fontWeight: "bold",
        marginHorizontal: 12,
        color: "#9D174D",
    },

    divisoria: {
        width: "10%",
        alignItems: "center",
    },

    txtVs: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#DB2777",
    },

    resultado: {
        backgroundColor: "#FDF2F8",
        width: "100%",
        padding: 15,
        borderRadius: 10,
        marginTop: 25,
        alignItems: "center",
    },

    textoResultado: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#9D174D",
    },
});