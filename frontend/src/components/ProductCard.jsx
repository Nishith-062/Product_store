import { Button, Card, Image, Text } from "@chakra-ui/react"
import { useProductStore } from "../store/product";

const ProductCard = ({product}) => {
    const {deleteProduct,fetchproduct}=useProductStore()

    async function handleDelete(pid){
        await deleteProduct(pid)
        fetchproduct(); // Re-fetch products after deletion

    }

  return (
    <Card.Root maxW="250px" m={"2"} overflow="hidden">
      <Image
        src={product.img_url}
        alt="Green double couch with wooden legs"
      />
      <Card.Body >
        <Card.Title>{product.name}</Card.Title>
        <Text textStyle="2xl" fontWeight="medium" letterSpacing="tight" mt="2">
          ${product.price}
        </Text>
      </Card.Body>
      <Card.Footer gap="2">
        <Button variant="solid" colorPalette='red' onClick={()=>handleDelete(product.id)}>Delete</Button>
      </Card.Footer>
    </Card.Root>
  )
}

export default ProductCard