import { useEffect, useState } from "react";
import type { TransferFormState } from "../components/transfer/TransferForm";


export type TransferError = {
    [K in keyof TransferFormState]?: string;
}

export const useTransfer = () => {

    const [isSuccess, setIsSuccess] = useState<boolean>(false);
      const [error, setError] = useState<TransferError>({});
      const [isFetching, setIsFetching] = useState<boolean>(false);

      const [state, setState] = useState<TransferFormState>({
            receiver: '',
            iban: '',
            amount: 0,
            description: '',
            operation: 'Sofort'
        });


    useEffect(() => {
        console.log('***error', error);
    }, [error])
    const resetForm = () => {
        setState({
            receiver: '',
            iban: '',
            amount: 0,
            description: '',
            operation: 'Sofort'
        })
    }

    const transferMoney = () => {
        setIsFetching(true);

        fetch('http://localhost:3000/api/transfers', {
            method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...state, amount: Number(state.amount) })
        })
        .then(res => {
            if(!res.ok) {
                throw new Error('Error to fetch data')
            }

            setIsSuccess(true);
            setError('')
        })
        .catch((e) => {
            setIsSuccess(false);
          

              if (e.errors) {
       
                    setError(Object.values(e.errors).join(' '));
                }

            })
        .finally(() => {
            setIsFetching(false);
        });
    }


    return {
        transferMoney,
        transferState: state,
        setTarnsferState: setState,
        isFetching,
        error,
        isSuccess,
        resetForm
    }
}