import {
    View,
    StyleSheet,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function Exe13() {
    const [ligado, setLigado] = React.useState(false);
    const [temperatura, setTemperatura] = React.useState(23);

    const aumentar = () => {
        if (ligado && temperatura < 30) {
            setTemperatura(temperatura + 1);
        }
    };

    const diminuir = () => {
        if (ligado && temperatura > 16) {
            setTemperatura(temperatura - 1);
        }
    };

    let mensagem = "Desligado";
    if (ligado) {
        if (temperatura <= 20) {
            mensagem = "Muito frio";
        } else if (temperatura >= 26) {
            mensagem = "Temperatura alta";
        } else {
            mensagem = "Temperatura agradável";
        }
    }

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>
                <Text style={css.titulo}>Ar-Condicionado</Text>

                <View style={[css.visor, !ligado && css.visorDesligado]}>
                    <Text style={[css.textoTemp, !ligado && css.textoInativo]}>
                        {ligado ? `${temperatura}°C` : "--°C"}
                    </Text>
                    <Text style={[css.textoMensagem, !ligado && css.textoInativo]}>
                        {mensagem}
                    </Text>
                </View>

                <View style={css.controles}>
                    <Pressable
                        style={[css.btnTemp, !ligado && css.btnTempDesativado]}
                        onPress={diminuir}
                    >
                        <Text style={css.txtBtnTemp}>-</Text>
                    </Pressable>

                    <Pressable
                        style={[css.btnTemp, !ligado && css.btnTempDesativado]}
                        onPress={aumentar}
                    >
                        <Text style={css.txtBtnTemp}>+</Text>
                    </Pressable>
                </View>

                <Pressable
                    style={[css.botao, ligado ? css.btnDesligar : css.btnLigar]}
                    onPress={() => setLigado(!ligado)}
                >
                    <Text style={css.textoBotao}>{ligado ? "Desligar" : "Ligar"}</Text>
                </Pressable>
            </View>
        </View>
    );
}

const css = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: "rgba(232,173,225,0.93)",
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

    visor: {
        backgroundColor: "#dcfce7",
        width: "100%",
        padding: 20,
        borderRadius: 15,
        alignItems: "center",
        marginBottom: 25,
        borderWidth: 2,
        borderColor: "#ffffff",
    },

    visorDesligado: {
        backgroundColor: "#f1f5f9",
        borderColor: "#e2e8f0",
    },

    textoTemp: {
        fontSize: 48,
        fontWeight: "bold",
        color: "#166534",
    },

    textoMensagem: {
        fontSize: 16,
        color: "#15803d",
        fontWeight: "bold",
        marginTop: 5,
    },

    textoInativo: {
        color: "rgba(248,216,244,0.93)",
    },

    controles: {
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-around",
        marginBottom: 25,
    },

    btnTemp: {
        backgroundColor: "#f1f5f9",
        borderWidth: 1,
        borderColor: "#cbd5e1",
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
    },

    btnTempDesativado: {
        backgroundColor: "#f8fafc",
        borderColor: "#e2e8f0",
    },

    txtBtnTemp: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#f33ab2",
    },

    botao: {
        width: "100%",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
    },

    btnLigar: {
        backgroundColor: "#ec94e5",
    },

    btnDesligar: {
        backgroundColor: "rgba(232,173,225,0.93)",
    },

    textoBotao: {
        color: "#ffffff",
        fontSize: 17,
        fontWeight: "bold",
    },
});