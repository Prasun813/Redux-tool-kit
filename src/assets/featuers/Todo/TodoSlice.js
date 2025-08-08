import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: 'counter',
    initialState:{
        value: 0,
    },
    reducers: {
        add: (state) => {
            state.value += 1;
        },
        substract: (state) => {
            state.value -= 1;
            if(state.value < 0) return state.value = 0;
        }
    },
})

export const { add, substract } =   counterSlice.actions;


export default counterSlice.reducer;

