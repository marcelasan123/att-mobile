import {
    View,
    StyleSheet,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function Exe14() {
    const [tamanho, setTamanho] = React.useState("Média");
    const [borda, setBorda] = React.useState(false);
    const [refri, setRefri] = React.useState(false);

    const [mostrarResumo, setMostrarResumo] = React.useState(false);

    const precos = {
        Pequena: 30,
        Média: 45,
        Grande: 60,
        Borda: 10,
        Refri: 8,
    };

    const total = precos[tamanho] + (borda ? precos.Borda : 0) + (refri ? precos.Refri : 0);

    const finalizarPedido = () => {
        setTamanho("Média");
        setBorda(false);
        setRefri(false);
        setMostrarResumo(false);
    };

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>
                <Text style={css.titulo}>Pizzaria</Text>

                {!mostrarResumo ? (
                    <>
                        <Text style={css.label}>Tamanho da Pizza:</Text>
                        <View style={css.linhaOpcoes}>
                            {["Pequena", "Média", "Grande"].map((opcao) => (
                                <Pressable
                                    key={opcao}
                                    style={[css.btnOpcao, tamanho === opcao && css.btnOpcaoAtivo]}
                                    onPress={() => setTamanho(opcao)}
                                >
                                    <Text style={[css.txtOpcao, tamanho === opcao && css.txtOpcaoAtivo]}>
                                        {opcao}
                                    </Text>
                                </Pressable>
                            ))}
                        </View>

                        <Text style={css.label}>Adicionais:</Text>
                        <Pressable
                            style={[css.btnAdicional, borda && css.btnAdicionalAtivo]}
                            onPress={() => setBorda(!borda)}
                        >
                            <Text style={[css.txtAdicional, borda && css.txtAdicionalAtivo]}>
                                {borda ? "✅" : "⬜"} Borda Recheada (+ R$ 10,00)
                            </Text>
                        </Pressable>

                        <Pressable
                            style={[css.btnAdicional, refri && css.btnAdicionalAtivo]}
                            onPress={() => setRefri(!refri)}
                        >
                            <Text style={[css.txtAdicional, refri && css.txtAdicionalAtivo]}>
                                {refri ? "✅" :"⬜️"} Refrigerante (+ R$ 8,00)
                            </Text>
                        </Pressable>

                        <Pressable style={css.botao} onPress={() => setMostrarResumo(true)}>
                            <Text style={css.textoBotao}>Ver Resumo</Text>
                        </Pressable>
                    </>
                ) : (
                    <>
                        <View style={css.resumo}>
                            <Text style={css.tituloResumo}>Resumo do Pedido</Text>

                            <Text style={css.textoResumo}>
                                Pizza {tamanho}: R$ {precos[tamanho].toFixed(2)}
                            </Text>

                            {borda && (
                                <Text style={css.textoResumo}>
                                    Borda Recheada: R$ {precos.Borda.toFixed(2)}
                                </Text>
                            )}

                            {refri && (
                                <Text style={css.textoResumo}>
                                    Refrigerante: R$ {precos.Refri.toFixed(2)}
                                </Text>
                            )}

                            <View style={css.linhaSeparadora} />

                            <Text style={css.textoTotal}>
                                Total: R$ {total.toFixed(2)}
                            </Text>
                        </View>

                        <Pressable style={[css.botao, { backgroundColor: "#16a34a" }]} onPress={finalizarPedido}>
                            <Text style={css.textoBotao}>Finalizar Pedido</Text>
                        </Pressable>

                        <Pressable style={[css.botao, css.botaoVoltar]} onPress={() => setMostrarResumo(false)}>
                            <Text style={css.textoBotaoVoltar}>Voltar e Editar</Text>
                        </Pressable>
                    </>
                )}
            </View>
        </View>
    );
}

const css = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: "rgba(236,148,229,0.93)",
        justifyContent: "center",
        alignItems: "center",
    },

    caixa: {
        backgroundColor: "#ffffff",
        width: "90%",
        padding: 25,
        borderRadius: 20,
        alignItems: "center",
    },

    titulo: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#1e3a5f",
        marginBottom: 20,
    },

    label: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#1e3a5f",
        alignSelf: "flex-start",
        marginBottom: 10,
        marginTop: 5,
    },

    linhaOpcoes: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        marginBottom: 15,
    },

    btnOpcao: {
        backgroundColor: "#f1f5f9",
        borderWidth: 1,
        borderColor: "#cbd5e1",
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 8,
        width: "31%",
        alignItems: "center",
    },

    btnOpcaoAtivo: {
        backgroundColor: "#f33ab2",
        borderColor: "#ec94e5",
    },

    txtOpcao: {
        color: "#475569",
        fontWeight: "bold",
        fontSize: 14,
    },

    txtOpcaoAtivo: {
        color: "#ffffff",
    },

    btnAdicional: {
        backgroundColor: "#f1f5f9",
        borderWidth: 1,
        borderColor: "#cbd5e1",
        width: "100%",
        padding: 12,
        borderRadius: 8,
        marginBottom: 10,
        alignItems: "flex-start",
    },

    btnAdicionalAtivo: {
        backgroundColor: "#eff6ff",
        borderColor: "rgba(236,148,229,0.93)",
    },

    txtAdicional: {
        color: "rgba(232,173,225,0.93)",
        fontSize: 15,
        fontWeight: "bold",
    },

    txtAdicionalAtivo: {
        color: "#ec94e5",
    },

    botao: {
        backgroundColor: "#5f1e4d",
        width: "100%",
        padding: 14,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 15,
    },

    textoBotao: {
        color: "#ffffff",
        fontSize: 17,
        fontWeight: "bold",
    },

    botaoVoltar: {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "#e667b9",
        marginTop: 10,
    },

    textoBotaoVoltar: {
        color: "#ec94e5",
        fontSize: 17,
        fontWeight: "bold",
    },

    resumo: {
        backgroundColor: "#f8fafc",
        borderWidth: 1,
        borderColor: "rgba(236,148,229,0.93)",
        width: "100%",
        padding: 20,
        borderRadius: 10,
        alignItems: "flex-start",
        marginBottom: 10,
    },

    tituloResumo: {
        fontSize: 18,
        fontWeight: "bold",
        color: "rgba(248,216,244,0.93)",
        marginBottom: 15,
        alignSelf: "center",
    },

    textoResumo: {
        fontSize: 16,
        color: "rgba(232,173,225,0.93)",
        marginBottom: 8,
    },

    linhaSeparadora: {
        height: 1,
        backgroundColor: "#cbd5e1",
        width: "100%",
        marginVertical: 15,
    },

    textoTotal: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#e667b9",
        alignSelf: "flex-end",
    },
});