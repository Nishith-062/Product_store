import { Box, Button, Container, Heading, Input, VStack } from "@chakra-ui/react";
import { useState } from "react";
import { useProductStore } from "../store/product";

function CreatePage(){

    const [newProduct, setNewProduct] = useState({
		name: "",
		price: "",
		image: "",
	});
	const {createProduct}=useProductStore();
	async function handleAddProduct(){
		const {success,message}= await createProduct(newProduct)
		console.log(success)
		console.log(message);
		setNewProduct({name: "",
			price: "",
			image: "",})
		

	}

    return(
        <Container maxW={"container.sm"}>
			<VStack spacing={8}>
				<Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={8}>
					Create New Product
				</Heading>

				<Box w={"full"} p={6} rounded={"lg"} shadow={"md"}>
					<VStack spacing={4}>
						<Input
							placeholder='Product Name'
							name='name'
							value={newProduct.name}
							onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
						/>
						<Input
							placeholder='Price'
							name='price'
							type='number'
							value={newProduct.price}
							onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
						/>
						<Input
							placeholder='Image URL'
							name='image'
							value={newProduct.image}
							onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
						/>

						<Button onClick={handleAddProduct} colorScheme='blue' w='full'>
							Add Product
						</Button>
					</VStack>
				</Box>
			</VStack>




		</Container>
    )
}

export default CreatePage