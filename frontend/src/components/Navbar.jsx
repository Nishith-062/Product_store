import { Container, Flex, HStack, Button } from '@chakra-ui/react';

import { Link } from 'react-router-dom';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

function Navbar() {


    return (
        <Container maxW="1140px" px={4} >
            <Flex 
                h={16}
                alignItems="center"
                justify="space-between"
                direction={{
                    base: 'column',
                    sm: 'row',
                }}
            >
                <Link to="/">Product Store <ShoppingCartIcon /> </Link>
                <HStack spacing="4px">
                    <Link to="/create">
                        <Fab color="primary" size="small" aria-label="add">
                            <AddIcon />
                        </Fab>
                    </Link>
                </HStack>
            </Flex>
        </Container>
    );
}

export default Navbar;
