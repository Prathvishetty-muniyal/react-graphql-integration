import { ApolloClient,InMemoryCache } from "@apollo/client";

const client=new ApolloClient({


uri:'https://api2.itcstore.in/graphql',

cache: new InMemoryCache(),

})
export default client;
