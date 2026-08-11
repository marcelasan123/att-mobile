import {
    View,
    StyleSheet,
    TextInput,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function Exe10() {
    const [usuario, setUsuario] = React.useState("");
    const [senha, setSenha] = React.useState("");

    const [tentativas, setTentativas] = React.useState(0);
    const [bloqueado, setBloqueado] = React.useState(false);
    const [mensagem, setMensagem] = React.useState("");
    const [logado, setLogado] = React.useState(false);

    const fazerLogin = () => {
        if (bloqueado) return;

        if (usuario === "admin" && senha === "1234") {
            setLogado(true);
            setMensagem("");
            setTentativas(0);
        } else {
            const novasTentativas = tentativas + 1;
            setTentativas(novasTentativas);

            if (novasTentativas >= 3) {
                setBloqueado(true);
                setMensagem("Acesso bloqueado!");
            } else {
                setMensagem(`Dados incorretos. Tentativas restantes: ${3 - novasTentativas}`);
            }
        }
    };

    const sair = () => {
        setLogado(false);
        setUsuario("");
        setSenha("");
    };

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>
                <Text style={css.titulo}>Login</Text>

                {!logado ? (
                    <>
                        <TextInput
                            onChangeText={setUsuario}
                            value={usuario}
                            placeholder="Usuário"
                            style={css.input}
                            editable={!bloqueado}
                        />

                        <TextInput
                            onChangeText={setSenha}
                            value={senha}
                            placeholder="Senha"
                            secureTextEntry={true}
                            style={css.input}
                            editable={!bloqueado}
                        />

                        {mensagem !== "" && (
                            <Text style={bloqueado ? css.textoBloqueado : css.textoErro}>
                                {mensagem}
                            </Text>
                        )}

                        <Pressable
                            style={[css.botao, bloqueado && css.botaoDesativado]}
                            onPress={fazerLogin}
                            disabled={bloqueado}
                        >
                            <Text style={css.textoBotao}>Entrar</Text>
                        </Pressable>
                    </>
                ) : (
                    <>
                        <View style={css.resultado}>
                            <Text style={css.textoSucesso}>
                                Bem-vindo ao sistema, Admin!
                            </Text>
                        </View>

                        <Pressable style={[css.botao, { marginTop: 20 }]} onPress={sair}>
                            <Text style={css.textoBotao}>Sair</Text>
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

    botaoDesativado: {
        backgroundColor: "#F9A8D4",
    },

    textoBotao: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "bold",
    },

    textoErro: {
        color: "#DB2777",
        fontSize: 14,
        fontWeight: "bold",
        marginBottom: 10,
        textAlign: "center",
    },

    textoBloqueado: {
        color: "#BE185D",
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 10,
        textAlign: "center",
    },

    resultado: {
        backgroundColor: "#FDF2F8",
        width: "100%",
        padding: 20,
        borderRadius: 10,
        marginTop: 10,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#FBCFE8",
    },

    textoSucesso: {
        fontSize: 18,
        color: "#9D174D",
        fontWeight: "bold",
        textAlign: "center",
    },
});