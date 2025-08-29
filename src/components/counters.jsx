import React, { Component } from 'react';
import 'bootstrap/dist/css/bootstrap.css';
import Counter from './counter';
class Counters extends Component {

    render() { 
        const {onReset, counters, onIncrement, onDelete} = this.props;
        console .log("Counters - Rendered");
        return (
            <div>
                <button onClick={onReset} className='btn btn-primary btn-sm m-2'>reset</button>
        {counters.map(counter=>
            <div key={counter.id}>
                <Counter 
                    onDelete={onDelete} 
                    value={counter.value} 
                    counter={counter}
                    onIncrement={onIncrement}

                />
                <h4>title</h4>
            </div>
        )}
    </div>
);
    }
}
 
export default Counters;