import { ORDER_CREATE_FAIL, ORDER_CREATE_REQUEST, ORDER_CREATE_SUCCESS, ORDER_DETAILS_FAIL, ORDER_DETAILS_REQUEST, ORDER_DETAILS_SUCCESS, ORDER_MINE_FAIL, ORDER_MINE_REQUEST, ORDER_MINE_SUCCESS, ORDER_PAY_FAIL, ORDER_PAY_REQUEST, ORDER_PAY_SUCCESS } from "../constants/OrderConstant"
import { CART_EMPTY } from "../constants/CartConstant";
import { getApiErrorMessage, apiGet, apiPost, apiPut } from "../utils/apiUtils";

export const createdOrder = (order) => async (dispatch, getState) => {
    dispatch({
        type: ORDER_CREATE_REQUEST,
        payload: order
    })

    try{
        const {data} = await apiPost('/api/orders', order, getState);

        dispatch({
            type: ORDER_CREATE_SUCCESS,
            payload: data.order
        });
        dispatch({
            type: CART_EMPTY
        });

        localStorage.removeItem("cartItems");
    }
    catch(error){
        dispatch({
            type: ORDER_CREATE_FAIL,
            payload: getApiErrorMessage(error),
        });
    }
}


export const detailsOrder = (orderId) => async (dispatch, getState) => {
  dispatch({ type: ORDER_DETAILS_REQUEST, payload: orderId });
  try {
    const { data } = await apiGet(`/api/orders/${orderId}`, getState);
    dispatch({ type: ORDER_DETAILS_SUCCESS, payload: data });
  } catch (error) {
    dispatch({ type: ORDER_DETAILS_FAIL, payload: getApiErrorMessage(error) });
  }
};



export const payOrder = (order, paymentResult) => async (dispatch, getState) => {
  dispatch({
    type: ORDER_PAY_REQUEST,
    payload: {order, paymentResult}
  });

  try{
    const {data} = await apiPut(`/api/orders/${order._id}/pay`, paymentResult, getState);
    dispatch({ type: ORDER_PAY_SUCCESS, payload: data });

  }
  catch(error){
    dispatch({ type: ORDER_PAY_FAIL, payload: getApiErrorMessage(error) });
  }
};


export const listOrderMine = () => async(dispatch, getState) => {
  dispatch({
    type: ORDER_MINE_REQUEST,
  });

  try{
    const {data} = await apiGet('/api/orders/mine', getState);
    dispatch({type: ORDER_MINE_SUCCESS, payload: data});
  }
  catch(error){
    dispatch({ type: ORDER_MINE_FAIL, payload: getApiErrorMessage(error) });
  }

}
