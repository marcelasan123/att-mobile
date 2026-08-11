import {
    View,
    StyleSheet,
    Text,
    Pressable,
    Image,
} from "react-native";

import React from "react";

export default function Exe06() {
    const [qtd1, setQtd1] = React.useState(0);
    const [qtd2, setQtd2] = React.useState(0);
    const [qtd3, setQtd3] = React.useState(0);

    const preco1 = 25;
    const preco2 = 50;
    const preco3 = 150;

    const totalItens = qtd1 + qtd2 + qtd3;
    const totalValor = (qtd1 * preco1) + (qtd2 * preco2) + (qtd3 * preco3);

    const diminuir = (qtd, setQtd) => {
        if (qtd > 0) setQtd(qtd - 1);
    };

    return (
        <View style={css.fundo}>
            <View style={css.caixa}>
                <Text style={css.titulo}>Carrinho de Compras</Text>

                <View style={css.produto}>
                    <Image
                        source={{ uri: "https://cdn-icons-png.flaticon.com/512/863/863684.png" }}
                        style={css.fotoProduto}
                    />
                    <View style={css.infoProduto}>
                        <Text style={css.nomeProduto}>Camiseta</Text>
                        <Text style={css.precoProduto}>R$ {preco1.toFixed(2)}</Text>
                    </View>
                    <View style={css.controles}>
                        <Pressable style={css.btnQtd} onPress={() => diminuir(qtd1, setQtd1)}>
                            <Text style={css.txtBtn}>-</Text>
                        </Pressable>
                        <Text style={css.txtQtd}>{qtd1}</Text>
                        <Pressable style={css.btnQtd} onPress={() => setQtd1(qtd1 + 1)}>
                            <Text style={css.txtBtn}>+</Text>
                        </Pressable>
                    </View>
                </View>

                <View style={css.produto}>
                    <Image
                        source={{ uri: "https://cdn-icons-png.flaticon.com/512/2093/2093764.png" }}
                        style={css.fotoProduto}
                    />
                    <View style={css.infoProduto}>
                        <Text style={css.nomeProduto}>Calça</Text>
                        <Text style={css.precoProduto}>R$ {preco2.toFixed(2)}</Text>
                    </View>
                    <View style={css.controles}>
                        <Pressable style={css.btnQtd} onPress={() => diminuir(qtd2, setQtd2)}>
                            <Text style={css.txtBtn}>-</Text>
                        </Pressable>
                        <Text style={css.txtQtd}>{qtd2}</Text>
                        <Pressable style={css.btnQtd} onPress={() => setQtd2(qtd2 + 1)}>
                            <Text style={css.txtBtn}>+</Text>
                        </Pressable>
                    </View>
                </View>

                <View style={css.produto}>
                    <Image
                        source={{ uri: "https://cdn-icons-png.flaticon.com/512/1113/1113337.png" }}
                        style={css.fotoProduto}
                    />
                    <View style={css.infoProduto}>
                        <Text style={css.nomeProduto}>Boné</Text>
                        <Text style={css.precoProduto}>R$ {preco3.toFixed(2)}</Text>
                    </View>
                    <View style={css.controles}>
                        <Pressable style={css.btnQtd} onPress={() => diminuir(qtd3, setQtd3)}>
                            <Text style={css.txtBtn}>-</Text>
                        </Pressable>
                        <Text style={css.txtQtd}>{qtd3}</Text>
                        <Pressable style={css.btnQtd} onPress={() => setQtd3(qtd3 + 1)}>
                            <Text style={css.txtBtn}>+</Text>
                        </Pressable>
                    </View>
                </View>

                <View style={css.resultado}>
                    <Text style={css.textoResultado}>
                        Total de Itens: {totalItens}
                    </Text>

                    <Text style={[css.textoResultado, { fontWeight: "bold" }]}>
                        Valor Total: R$ {totalValor.toFixed(2)}
                    </Text>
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
        width: "90%",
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

    produto: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#FDF2F8",
        width: "100%",
        padding: 12,
        borderRadius: 10,
        marginBottom: 10,
    },

    fotoProduto: {
        width: 45,
        height: 45,
        marginRight: 15,
    },

    infoProduto: {
        flex: 1,
    },

    nomeProduto: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#9D174D",
    },

    precoProduto: {
        fontSize: 14,
        color: "#BE185D",
    },

    controles: {
        flexDirection: "row",
        alignItems: "center",
    },

    btnQtd: {
        backgroundColor: "#EC4899",
        width: 32,
        height: 32,
        borderRadius: 8,
        alignItems: "center",
        justifyContent: "center",
    },

    txtBtn: {
        color: "#ffffff",
        fontSize: 18,
        fontWeight: "bold",
    },

    txtQtd: {
        fontSize: 16,
        fontWeight: "bold",
        marginHorizontal: 12,
        color: "#9D174D",
    },

    resultado: {
        backgroundColor: "#FDF2F8",
        width: "100%",
        padding: 15,
        borderRadius: 10,
        marginTop: 15,
    },

    textoResultado: {
        fontSize: 16,
        color: "#9D174D",
        marginBottom: 7,
    },
});