import {View,Text,FlatList,StyleSheet,ActivityIndicator} from 'react-native'
import {useQuery} from '@tanstack/react-query' //Hook para fazer queries
import fetchPosts from './api/posts'//Função para buscar users

export default function App(){
    //O useQuery é o hook principal do Tanstack Query
    //  queryKey: Chave única para identificar esse query
    // queryFn: Função que executa a requisição

    const{data,isLoading,isError,error} = useQuery({
        queryKey:['posts'],
        queryFn: fetchPosts
    })

    //Exibe um spinner enquanto os dados estão sendo carregados
    if(isLoading){
        return <ActivityIndicator size='large' style={styles.center}/>
    }

    //Exibe uma msg de error, se houver falaha na requisição
    if(isError){
        return(
        <View style={styles.center}>
            <Text>Error ao buscar os dados</Text>
            <Text>Mensagem de erro:{error.message}</Text>
        </View>
        )
    }
}