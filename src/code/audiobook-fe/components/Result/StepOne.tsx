import _ from 'lodash';
import Loading from '@/components/Loading';
import { audioBookStore } from "store/audio-book";


export default function StepOne() {

    const { loading } = audioBookStore();
    return (
        <div >
            {loading && <Loading />}
        </div>
    );
}
