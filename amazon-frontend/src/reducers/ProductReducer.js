import { 
    PRODUCT_LIST_REQUEST, 
    PRODUCT_LIST_FAIL, 
    PRODUCT_LIST_SUCCESS,
    PRODUCT_DETAILS_REQUEST, 
    PRODUCT_DETAILS_FAIL, 
    PRODUCT_DETAILS_SUCCESS 

} from "../constants/ProductConstants";
import { createAsyncReducer } from "../utils/reduxUtils";

export const prodcutListReducer = createAsyncReducer(
    PRODUCT_LIST_REQUEST,
    PRODUCT_LIST_SUCCESS,
    PRODUCT_LIST_FAIL,
    { dataKey: "products", initialState: { loading: true, products: [] } }
);

export const prodcutDetailsReducer = createAsyncReducer(
    PRODUCT_DETAILS_REQUEST,
    PRODUCT_DETAILS_SUCCESS,
    PRODUCT_DETAILS_FAIL,
    { dataKey: "product", initialState: { loading: true, product: {} } }
);
