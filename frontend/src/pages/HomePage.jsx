import { Container, SimpleGrid, Text, VStack } from "@chakra-ui/react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useProductStore } from "../store/product";
import ProductCard from "@/components/ProductCard";
function HomePage(){
	const {fetchproduct,products}=useProductStore();
	const flattenedProducts = products.flat(); // Flatten nested arrays

	useEffect(()=>{
		fetchproduct()
	},[])
	console.log(flattenedProducts);
	

    return(
        <Container maxW='container.xl' py={12}>
			<VStack spacing={8}>
				<Text
					fontSize={"30px"}
					fontWeight={"bold"}
					bgGradient={"linear(to-r, cyan.400, blue.500)"}
					textAlign={"center"}
				>
					Current Products 🚀
				</Text>

				<SimpleGrid
				columns={{base:1,
					md:2,
					lg:4
				}}
				spacing={10}
				w={"full"}
				>
				{flattenedProducts.map((product,index) => (
					<ProductCard key={index} product={product} />
					))}
				</SimpleGrid>

				{flattenedProducts.length === 0 && (
  <Text fontSize='xl' textAlign="center" fontWeight='bold' color='gray.500'>
    No products found 😢
    <Link to="/create">
      <Text as='span' color='blue.500' _hover={{ textDecoration: "underline" }}>
        Create a product
      </Text>
    </Link>
  </Text>
)}

            </VStack>

        </Container>
    )
}

export default HomePage