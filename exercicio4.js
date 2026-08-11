import {
    View,
    StyleSheet,
    TextInput,
    Text,
    Pressable,
} from "react-native";

import React from "react";

export default function App() {
    const [objetivo, setObjetivo] = React.useState("");
    const [guardado, setGuardado] = React.useState("");
    const [mensal, setMensal] = React.useState("");

    const [falta, setFalta] = React.useState("");
    const [meses, setMeses] = React.useState("");

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>


                <Text style={css.titulo}>Meta de Economia</Text>

                <TextInput
                    onChangeText={setObjetivo}
                    value={objetivo}
                    placeholder="Valor que deseja juntar (R$)"
                    keyboardType="numeric"
                    style={css.input}
                />

                <TextInput
                    onChangeText={setGuardado}
                    value={guardado}
                    placeholder="Quanto já possui (R$)"
                    keyboardType="numeric"
                    style={css.input}
                />

                <TextInput
                    onChangeText={setMensal}
                    value={mensal}
                    placeholder="Economia por mês (R$)"
                    keyboardType="numeric"
                    style={css.input}
                />

                <Pressable
                    style={css.botao}
                    onPress={() => {
                        const valorFalta = Number(objetivo) - Number(guardado);
                        const qtdMeses = valorFalta / Number(mensal);

                        setFalta(valorFalta);
                        setMeses(Math.ceil(qtdMeses));
                    }}
                >
                    <Text style={css.textoBotao}>Calcular</Text>
                </Pressable>

                {falta !== "" && (
                    <View style={css.resultado}>
                        <Text style={css.textoResultado}>
                            Valor que falta: R$ {Number(falta).toFixed(2)}
                        </Text>

                        <Text style={[css.textoResultado, { fontWeight: 'bold' }]}>
                            Tempo necessário: {meses} meses
                        </Text>
                    </View>
                )}
            </View>
        </View>
    );
}
const css = StyleSheet.create({
    fundo: {
        flex: 1,
        backgroundColor: "#FDE7F1",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    caixa: {
        backgroundColor: "#FFFFFF",
        width: "90%",
        padding: 28,
        borderRadius: 24,
        alignItems: "center",

        elevation: 7,

        shadowColor: "#DB2777",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.15,
        shadowRadius: 8,
    },

    titulo: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#BE185D",
        marginBottom: 25,
        textAlign: "center",
    },

    input: {
        width: "100%",
        backgroundColor: "#FFF7FB",
        borderWidth: 1.5,
        borderColor: "#F9A8D4",
        borderRadius: 14,
        padding: 14,
        marginBottom: 14,
        fontSize: 16,
        color: "#831843",
    },

    botao: {
        backgroundColor: "#EC4899",
        width: "100%",
        paddingVertical: 15,
        borderRadius: 14,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 8,

        elevation: 3,
    },

    textoBotao: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "bold",
        letterSpacing: 0.5,
    },

    resultado: {
        backgroundColor: "#FDF2F8",
        width: "100%",
        padding: 18,
        borderRadius: 14,
        marginTop: 22,
        borderWidth: 1,
        borderColor: "#FBCFE8",
    },

    textoResultado: {
        fontSize: 16,
        color: "#9D174D",
        marginBottom: 8,
        lineHeight: 22,
    },
});