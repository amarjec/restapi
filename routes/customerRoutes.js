import express from 'express';
import { 
    getCustomers, 
    createCustomer, 
    updateCustomer, 
    deleteCustomer 
} from '../controllers/customerController.js';

const router = express.Router();

// Routes without an ID parameter
router.route('/')
    .get(getCustomers)
    .post(createCustomer);

// Routes requiring a specific customer ID parameter
router.route('/:id')
    .put(updateCustomer)
    .delete(deleteCustomer);

export default router;