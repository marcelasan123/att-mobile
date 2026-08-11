import {
    View,
    StyleSheet,
    TextInput,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function Exe11() {
    const [nota1, setNota1] = React.useState("");
    const [nota2, setNota2] = React.useState("");
    const [nota3, setNota3] = React.useState("");
    const [nota4, setNota4] = React.useState("");

    const [media, setMedia] = React.useState("");
    const [situacao, setSituacao] = React.useState("");
    const [maior, setMaior] = React.useState("");
    const [menor, setMenor] = React.useState("");
    const [calculado, setCalculado] = React.useState(false);

    const calcular = () => {
        const n1 = Number(nota1);
        const n2 = Number(nota2);
        const n3 = Number(nota3);
        const n4 = Number(nota4);

        const mediaFinal = (n1 + n2 + n3 + n4) / 4;
        const notaMaior = Math.max(n1, n2, n3, n4);
        const notaMenor = Math.min(n1, n2, n3, n4);

        let status = "";
        if (mediaFinal >= 7) {
            status = "Aprovado";
        } else if (mediaFinal >= 5) {
            status = "Recuperação";
        } else {
            status = "Reprovado";
        }

        setMedia(mediaFinal);
        setSituacao(status);
        setMaior(notaMaior);
        setMenor(notaMenor);
        setCalculado(true);
    };

    const limpar = () => {
        setNota1("");
        setNota2("");
        setNota3("");
        setNota4("");
        setCalculado(false);
    };

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>
                <Text style={css.titulo}>Boletim Escolar</Text>

                {!calculado ? (
                    <>
                        <TextInput
                            onChangeText={setNota1}
                            value={nota1}
                            placeholder="1ª Nota"
                            keyboardType="numeric"
                            style={css.input}
                        />
                        <TextInput
                            onChangeText={setNota2}
                            value={nota2}
                            placeholder="2ª Nota"
                            keyboardType="numeric"
                            style={css.input}
                        />
                        <TextInput
                            onChangeText={setNota3}
                            value={nota3}
                            placeholder="3ª Nota"
                            keyboardType="numeric"
                            style={css.input}
                        />
                        <TextInput
                            onChangeText={setNota4}
                            value={nota4}
                            placeholder="4ª Nota"
                            keyboardType="numeric"
                            style={css.input}
                        />

                        <Pressable style={css.botao} onPress={calcular}>
                            <Text style={css.textoBotao}>Calcular Média</Text>
                        </Pressable>
                    </>
                ) : (
                    <>
                        <View style={css.resultado}>
                            <Text style={css.textoResultado}>
                                <Text style={{ fontWeight: "bold" }}>Média Final: </Text>
                                {Number(media).toFixed(1)}
                            </Text>

                            <Text style={css.textoResultado}>
                                <Text style={{ fontWeight: "bold" }}>Situação: </Text>
                                {situacao}
                            </Text>

                            <Text style={css.textoResultado}>
                                <Text style={{ fontWeight: "bold" }}>Maior Nota: </Text>
                                {Number(maior).toFixed(1)}
                            </Text>

                            <Text style={css.textoResultado}>
                                <Text style={{ fontWeight: "bold" }}>Menor Nota: </Text>
                                {Number(menor).toFixed(1)}
                            </Text>
                        </View>

                        <Pressable style={[css.botao, { marginTop: 20 }]} onPress={limpar}>
                            <Text style={css.textoBotao}>Novo Cálculo</Text>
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
            marginBottom: 10,
        },
    });