import {
    View,
    StyleSheet,
    TextInput,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function App() {
    const [nome, setNome] = React.useState("");
    const [idade, setIdade] = React.useState("");
    const [profissao, setProfissao] = React.useState("");

    const [cadastrado, setCadastrado] = React.useState(false);
    const [classificacao, setClassificacao] = React.useState("");

    const cadastrar = () => {
        const numIdade = Number(idade);

        if (numIdade < 18) {
            setClassificacao("Menor de idade");
        } else if (numIdade < 60) {
            setClassificacao("Adulta");
        } else {
            setClassificacao("Idosa");
        }

        setCadastrado(true);
    };

    const limpar = () => {
        setNome("");
        setIdade("");
        setProfissao("");
        setClassificacao("");
        setCadastrado(false);
    };

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>
                <Text style={css.titulo}>Ficha de Cadastro</Text>

                {!cadastrado ? (
                    <>
                        <TextInput
                            onChangeText={setNome}
                            value={nome}
                            placeholder="Nome completo"
                            style={css.input}
                        />

                        <TextInput
                            onChangeText={setIdade}
                            value={idade}
                            placeholder="Idade"
                            keyboardType="numeric"
                            style={css.input}
                        />

                        <TextInput
                            onChangeText={setProfissao}
                            value={profissao}
                            placeholder="Profissão"
                            style={css.input}
                        />

                        <Pressable style={css.botao} onPress={cadastrar}>
                            <Text style={css.textoBotao}>Cadastrar</Text>
                        </Pressable>
                    </>
                ) : (
                    <>
                        <View style={css.resultado}>
                            <Text style={css.textoResultado}>
                                <Text style={{ fontWeight: "bold" }}>Nome: </Text>
                                {nome}
                            </Text>

                            <Text style={css.textoResultado}>
                                <Text style={{ fontWeight: "bold" }}>Idade: </Text>
                                {idade} anos
                            </Text>

                            <Text style={css.textoResultado}>
                                <Text style={{ fontWeight: "bold" }}>Profissão: </Text>
                                {profissao}
                            </Text>

                            <Text style={[css.textoResultado, css.destaque]}>
                                Classificação: {classificacao}
                            </Text>
                        </View>

                        <Pressable style={[css.botao, { marginTop: 20 }]} onPress={limpar}>
                            <Text style={css.textoBotao}>Fazer novo Cadastro</Text>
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
        marginTop: 10,
        alignItems: "flex-start",
        borderWidth: 1,
        borderColor: "#FBCFE8",
    },

    textoResultado: {
        fontSize: 16,
        color: "#9D174D",
        marginBottom: 8,
    },

    destaque: {
        fontWeight: "bold",
        color: "#DB2777",
        marginTop: 10,
        fontSize: 17,
    },
});