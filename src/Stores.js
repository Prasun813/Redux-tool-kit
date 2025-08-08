import { configureStore } from "@reduxjs/toolkit";
import counterReducer from  "../src/assets/featuers/Todo/TodoSlice";

const store = configureStore({
    reducer:{
        counter: counterReducer,
    }
})
export default store;