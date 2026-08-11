import {
    View,
    StyleSheet,
    TextInput,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function App() {
    const [peso, setPeso] = React.useState("");
    const [meta, setMeta] = React.useState(0);
    const [consumido, setConsumido] = React.useState(0);

    const falta = meta - consumido;

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>


                <Text style={css.titulo}>Meta de Água</Text>

                <TextInput
                    onChangeText={setPeso}
                    value={peso}
                    placeholder="Digite seu peso (kg)"
                    keyboardType="numeric"
                    style={css.input}
                />

                <Pressable
                    style={css.botao}
                    onPress={() => {
                        setMeta(Number(peso) * 35);
                        setConsumido(0);
                    }}
                >
                    <Text style={css.textoBotao}>Calcular Meta</Text>
                </Pressable>

                {meta > 0 && (
                    <View style={css.resultado}>
                        <Text style={css.textoResultado}>
                            Meta Diária: {meta} ml
                        </Text>

                        <Text style={css.textoResultado}>
                            Já consumiu: {consumido} ml
                        </Text>

                        <Text style={[css.textoResultado, { fontWeight: 'bold' }]}>
                            Ainda falta: {falta > 0 ? falta : 0} ml
                        </Text>

                        <Pressable
                            style={[css.botao, { marginTop: 15 }]}
                            onPress={() => setConsumido(consumido + 250)}
                        >
                            <Text style={css.textoBotao}>+ 1 Copo (250ml)</Text>
                        </Pressable>
                    </View>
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
            backgroundColor: "#ffffff",
            width: "88%",
            padding: 25,
            borderRadius: 20,
            alignItems: "center",
        },

        imagem: {
            width: 130,
            height: 90,
            borderRadius: 15,
            marginBottom: 15,
        },

        titulo: {
            fontSize: 26,
            fontWeight: "bold",
            color: "#9D174D",
            marginBottom: 5,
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
            color: "#ffffff",
            fontSize: 17,
            fontWeight: "bold",
        },

        resultado: {
            backgroundColor: "#FDF2F8",
            width: "100%",
            padding: 15,
            borderRadius: 10,
            marginTop: 20,
        },

        textoResultado: {
            fontSize: 16,
            color: "#9D174D",
            marginBottom: 7,
        },
    });