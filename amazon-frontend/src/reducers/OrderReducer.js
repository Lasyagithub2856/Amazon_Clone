import { ORDER_CREATE_FAIL, ORDER_CREATE_REQUEST, ORDER_CREATE_RESET, ORDER_CREATE_SUCCESS, ORDER_DETAILS_FAIL, ORDER_DETAILS_REQUEST, ORDER_DETAILS_SUCCESS, ORDER_MINE_FAIL, ORDER_MINE_REQUEST, ORDER_MINE_SUCCESS, ORDER_PAY_FAIL, ORDER_PAY_REQUEST, ORDER_PAY_RESET, ORDER_PAY_SUCCESS } from "../constants/OrderConstant";
import { createAsyncReducer } from "../utils/reduxUtils";

export const orderCreateReducer = (state = {}, action) => {
    switch(action.type){
        case ORDER_CREATE_REQUEST:
            return {loading: true};
        
        case ORDER_CREATE_SUCCESS:
            return {loading: true, success: true, order: action.payload};

        case ORDER_CREATE_FAIL:
            return {loading: false, error: action.payload};
        
        case ORDER_CREATE_RESET:
            return {};

        default:
            return state;
    }
}

export const orderDetailsReducer = createAsyncReducer(
    ORDER_DETAILS_REQUEST,
    ORDER_DETAILS_SUCCESS,
    ORDER_DETAILS_FAIL,
    { dataKey: "order", initialState: { loading: true } }
);

export const orderPayReducer = createAsyncReducer(
    ORDER_PAY_REQUEST,
    ORDER_PAY_SUCCESS,
    ORDER_PAY_FAIL,
    { dataKey: "success", resetType: ORDER_PAY_RESET }
);

export const orderMineListReducer = createAsyncReducer(
    ORDER_MINE_REQUEST,
    ORDER_MINE_SUCCESS,
    ORDER_MINE_FAIL,
    { dataKey: "orders", initialState: { orders: [] } }
);
