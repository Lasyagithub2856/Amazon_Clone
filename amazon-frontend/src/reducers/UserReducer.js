import { USER_DETAILS_FAIL, USER_DETAILS_REQUEST, USER_DETAILS_SUCCESS, USER_REGISTER_FAIL, USER_REGISTER_REQUEST, USER_REGISTER_SUCCESS, USER_SIGNIN_FAIL, USER_SIGNIN_REQUEST, USER_SIGNIN_SUCCESS, USER_SIGNOUT, USER_UPDATE_PROFILE_FAIL, USER_UPDATE_PROFILE_REQUEST, USER_UPDATE_PROFILE_RESET, USER_UPDATE_PROFILE_SUCCESS } from "../constants/UserConstant";
import { createAsyncReducer } from "../utils/reduxUtils";


export const userRegisterReducer = createAsyncReducer(
    USER_REGISTER_REQUEST,
    USER_REGISTER_SUCCESS,
    USER_REGISTER_FAIL,
    { dataKey: "userInfo" }
);


export const userSigninReducer = (state ={}, action) => {
    switch(action.type){
        case USER_SIGNIN_REQUEST: 
            return {loading: true};
        case USER_SIGNIN_SUCCESS: 
            return {loading: false, userInfo: action.payload};
        case USER_SIGNIN_FAIL: 
            return {loading: false, error: action.payload};
        case USER_SIGNOUT: 
            return {};
        default: 
            return state;
    }
}


export const userDetailsReducer = createAsyncReducer(
    USER_DETAILS_REQUEST,
    USER_DETAILS_SUCCESS,
    USER_DETAILS_FAIL,
    { dataKey: "user", initialState: { loading: true } }
);


export const userUpdateProfileReducer = createAsyncReducer(
    USER_UPDATE_PROFILE_REQUEST,
    USER_UPDATE_PROFILE_SUCCESS,
    USER_UPDATE_PROFILE_FAIL,
    { dataKey: "success", resetType: USER_UPDATE_PROFILE_RESET }
);
