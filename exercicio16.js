import {
    View,
    StyleSheet,
    TextInput,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function Exe16() {
    const [nome, setNome] = React.useState("");
    const [nota, setNota] = React.useState(0);

    const [avaliado, setAvaliado] = React.useState(false);
    const [mensagem, setMensagem] = React.useState("");

    const [totalAvaliacoes, setTotalAvaliacoes] = React.useState(0);
    const [somaNotas, setSomaNotas] = React.useState(0);

    const enviarAvaliacao = () => {
        if (nome.trim() === "" || nota === 0) return;

        let msg = "";
        if (nota === 1) {
            msg = "Sentimos muito pela má experiência.";
        } else if (nota === 2) {
            msg = "Agradecemos o aviso, vamos melhorar.";
        } else if (nota === 3) {
            msg = "Obrigado pelo seu feedback!";
        } else if (nota === 4) {
            msg = "Ficamos felizes que tenha gostado!";
        } else if (nota === 5) {
            msg = "Incrível! Muito obrigado pela preferência!";
        }

        setMensagem(msg);
        setTotalAvaliacoes(totalAvaliacoes + 1);
        setSomaNotas(somaNotas + nota);
        setAvaliado(true);
    };

    const novaAvaliacao = () => {
        setNome("");
        setNota(0);
        setAvaliado(false);
    };

    const media = totalAvaliacoes > 0 ? (somaNotas / totalAvaliacoes).toFixed(1) : 0;

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>
                <Text style={css.titulo}>Avaliação</Text>

                {!avaliado ? (
                    <>
                        <TextInput
                            onChangeText={setNome}
                            value={nome}
                            placeholder="Seu nome"
                            style={css.input}
                        />

                        <Text style={css.label}>Qual a sua nota? (1 a 5)</Text>

                        <View style={css.linhaNotas}>
                            {[1, 2, 3, 4, 5].map((valor) => (
                                <Pressable
                                    key={valor}
                                    style={[css.btnNota, nota === valor && css.btnNotaAtivo]}
                                    onPress={() => setNota(valor)}
                                >
                                    <Text style={[css.txtNota, nota === valor && css.txtNotaAtivo]}>
                                        {valor}
                                    </Text>
                                </Pressable>
                            ))}
                        </View>

                        <Pressable
                            style={[css.botao, (nome === "" || nota === 0) && css.botaoDesativado]}
                            onPress={enviarAvaliacao}
                            disabled={nome === "" || nota === 0}
                        >
                            <Text style={css.textoBotao}>Enviar Avaliação</Text>
                        </Pressable>
                    </>
                ) : (
                    <>
                        <View style={css.resultado}>
                            <Text style={css.textoNome}>Obrigado, {nome}!</Text>
                            <Text style={css.textoMensagem}>{mensagem}</Text>
                        </View>

                        <Pressable style={css.botao} onPress={novaAvaliacao}>
                            <Text style={css.textoBotao}>Nova Avaliação</Text>
                        </Pressable>
                    </>
                )}

                {totalAvaliacoes > 0 && (
                    <View style={css.estatisticas}>
                        <Text style={css.tituloStats}>Média Geral do App</Text>
                        <View style={css.linhaStats}>
                            <View style={css.dadoStats}>
                                <Text style={css.valorStats}>{totalAvaliacoes}</Text>
                                <Text style={css.labelStats}>Avaliações</Text>
                            </View>
                            <View style={css.dadoStats}>
                                <Text style={css.valorStats}>{media}</Text>
                                <Text style={css.labelStats}>Média</Text>
                            </View>
                        </View>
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
        width: "90%",
        padding: 25,
        borderRadius: 20,
        alignItems: "center",
    },

    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#1e3a5f",
        marginBottom: 20,
    },

    input: {
        width: "100%",
        backgroundColor: "#f1f5f9",
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 10,
        padding: 12,
        marginBottom: 15,
        fontSize: 16,
    },

    label: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#ec94e5",
        alignSelf: "flex-start",
        marginBottom: 10,
    },

    linhaNotas: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        marginBottom: 25,
    },

    btnNota: {
        backgroundColor: "#f1f5f9",
        borderWidth: 1,
        borderColor: "#cbd5e1",
        width: 45,
        height: 45,
        borderRadius: 22.5,
        alignItems: "center",
        justifyContent: "center",
    },

    btnNotaAtivo: {
        backgroundColor: "#eab308",
        borderColor: "#ca8a04",
    },

    txtNota: {
        color: "#ffffff",
        fontWeight: "bold",
        fontSize: 18,
    },

    txtNotaAtivo: {
        color: "#ffffff",
    },

    botao: {
        backgroundColor: "rgba(248,216,244,0.93)",
        width: "100%",
        padding: 14,
        borderRadius: 10,
        alignItems: "center",
    },

    botaoDesativado: {
        backgroundColor: "rgba(232,173,225,0.93)",
    },

    textoBotao: {
        color: "#ffffff",
        fontSize: 17,
        fontWeight: "bold",
    },

    resultado: {
        backgroundColor: "#eff6ff",
        width: "100%",
        padding: 20,
        borderRadius: 10,
        alignItems: "center",
        marginBottom: 20,
    },

    textoNome: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#e667b9",
        marginBottom: 8,
    },

    textoMensagem: {
        fontSize: 16,
        color: "#f33ab2",
        textAlign: "center",
        fontWeight: "bold",
    },

    estatisticas: {
        marginTop: 25,
        paddingTop: 20,
        borderTopWidth: 1,
        borderColor: "#ec94e5",
        width: "100%",
        alignItems: "center",
    },

    tituloStats: {
        fontSize: 16,
        fontWeight: "bold",
        color: "rgba(236,148,229,0.93)",
        marginBottom: 15,
    },

    linhaStats: {
        flexDirection: "row",
        justifyContent: "space-around",
        width: "100%",
    },

    dadoStats: {
        alignItems: "center",
    },

    valorStats: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#e667b9",
    },

    labelStats: {
        fontSize: 14,
        color: "#6acca8",
    },
});