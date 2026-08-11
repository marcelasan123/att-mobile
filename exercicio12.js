import {
    View,
    StyleSheet,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function Exe12() {
    const [temaEscuro, setTemaEscuro] = React.useState(false);
    const [corPrimaria, setCorPrimaria] = React.useState("#2563eb");

    const corFundo = temaEscuro ? "#0f172a" : "#dbeafe";
    const corCaixa = temaEscuro ? "#1e293b" : "#ffffff";
    const corTexto = temaEscuro ? "#f8fafc" : "#1e3a5f";

    return (
        <View style={[css.fundo, { backgroundColor: corFundo }]}>
            <View style={[css.caixa, { backgroundColor: corCaixa }]}>
                <Text style={[css.titulo, { color: corTexto }]}>Personalização</Text>

                <Text style={[css.subtitulo, { color: corTexto }]}>Escolha o Tema:</Text>
                <View style={css.linha}>
                    <Pressable
                        style={[
                            css.botaoMetade,
                            { backgroundColor: !temaEscuro ? corPrimaria : "#64748b" }
                        ]}
                        onPress={() => setTemaEscuro(false)}
                    >
                        <Text style={css.textoBotao}>Claro</Text>
                    </Pressable>

                    <Pressable
                        style={[
                            css.botaoMetade,
                            { backgroundColor: temaEscuro ? corPrimaria : "#64748b" }
                        ]}
                        onPress={() => setTemaEscuro(true)}
                    >
                        <Text style={css.textoBotao}>Escuro</Text>
                    </Pressable>
                </View>

                <Text style={[css.subtitulo, { color: corTexto }]}>Cor Principal:</Text>
                <View style={css.linhaCores}>
                    <Pressable
                        style={[
                            css.circuloCor,
                            { backgroundColor: "#2563eb", borderWidth: corPrimaria === "#2563eb" ? 3 : 0 }
                        ]}
                        onPress={() => setCorPrimaria("#2563eb")}
                    />
                    <Pressable
                        style={[
                            css.circuloCor,
                            { backgroundColor: "#16a34a", borderWidth: corPrimaria === "#16a34a" ? 3 : 0 }
                        ]}
                        onPress={() => setCorPrimaria("#16a34a")}
                    />
                    <Pressable
                        style={[
                            css.circuloCor,
                            { backgroundColor: "#9333ea", borderWidth: corPrimaria === "#9333ea" ? 3 : 0 }
                        ]}
                        onPress={() => setCorPrimaria("#9333ea")}
                    />
                    <Pressable
                        style={[
                            css.circuloCor,
                            { backgroundColor: "#ea580c", borderWidth: corPrimaria === "#ea580c" ? 3 : 0 }
                        ]}
                        onPress={() => setCorPrimaria("#ea580c")}
                    />
                </View>

                <View style={[css.separador, { backgroundColor: temaEscuro ? "#334155" : "#e2e8f0" }]} />

                <Text style={[css.textoExemplo, { color: corTexto }]}>
                    A interface será atualizada automaticamente de acordo com as suas preferências.
                </Text>

                <Pressable style={[css.botaoInteiro, { backgroundColor: corPrimaria }]}>
                    <Text style={css.textoBotao}>Botão de Exemplo</Text>
                </Pressable>
            </View>
        </View>
    );
}

const css = StyleSheet.create({
    fundo: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    caixa: {
        width: "88%",
        padding: 25,
        borderRadius: 20,
        alignItems: "center",
    },

    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 25,
    },

    subtitulo: {
        fontSize: 16,
        fontWeight: "bold",
        alignSelf: "flex-start",
        marginBottom: 10,
        marginTop: 10,
    },

    linha: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        marginBottom: 20,
    },

    botaoMetade: {
        width: "48%",
        padding: 12,
        borderRadius: 10,
        alignItems: "center",
    },

    linhaCores: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        marginBottom: 20,
        paddingHorizontal: 10,
    },

    circuloCor: {
        width: 45,
        height: 45,
        borderRadius: 25,
        borderColor: "#FFFFFF",
    },

    separador: {
        width: "100%",
        height: 1,
        marginVertical: 20,
    },

    textoExemplo: {
        fontSize: 14,
        textAlign: "center",
        marginBottom: 20,
    },

    botaoInteiro: {
        width: "100%",
        padding: 14,
        borderRadius: 10,
        alignItems: "center",
    },

    textoBotao: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
    },
});