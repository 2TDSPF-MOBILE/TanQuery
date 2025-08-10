import { Image, View, Text, FlatList, StyleSheet, ActivityIndicator, Button } from 'react-native'
import { useQuery, useMutation } from '@tanstack/react-query' //Hook para fazer queries
import fetchPosts, { criarUsuario } from './api/posts'//Função para buscar users
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {
    //O useQuery é o hook principal do Tanstack Query
    //  queryKey: Chave única para identificar esse query
    // queryFn: Função que executa a requisição
    const { data, isLoading, isError, error, isFetching, refetch } = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts
    })

    //Mutation para criar um novo usuário
    const mutation = useMutation({
        mutationFn: criarUsuario, //Requisição para criarUsuario
        onSuccess: () => refetch()//Realiza a atualização da lista
    })

    //Dados para enviar
    const newUser = {
        name: "Fernando Pinéo",
        avatar: "https://avatars.githubusercontent.com/u/43411688"
    }

    //Exibe um spinner enquanto os dados estão sendo carregados
    if (isLoading) {
        return <ActivityIndicator size='large' style={styles.center} />
    }

    //Exibe uma msg de error, se houver falaha na requisição
    if (isError) {
        return (
            <View style={styles.center}>
                <Text>Error ao buscar os dados</Text>
                <Text>Mensagem de erro:{error.message}</Text>
            </View>
        )
    }

    return (
        <SafeAreaView>
            <Button 
                title={mutation.isPending?"Criando usuário":"Criar usuário"}
                onPress={()=>mutation.mutate(newUser)}
                disabled={mutation.isPending}
            />
            <FlatList
                data={data}
                refreshing={isFetching}//Mostra o spinner durante o refetch
                onRefresh={refetch}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Image source={{ uri: item.avatar }} width={200} height={200} />
                        <Text style={styles.title}>{item.name}</Text>
                    </View>
                )}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    item: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#ccc'
    },
    title: {
        fontWeight: 'bold',
        marginBottom: 4
    }
})