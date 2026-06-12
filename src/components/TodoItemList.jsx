import { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux'

import TodoItem from '@components/TodoItem';
import { fetchAllTodos } from '@/reducers/todoSlice';
//import { fetchAllTodos } from '@/actions'

class TodoItemList extends Component {
    /*
        true(myTodos 변수에 변동이 있으면) 이면 render() 함수가 호출됨
        false(myTodos 변수에 변동이 없으면) 이면 render() 함수가 호출되지 않음 (렌더링 생략)
    */
    shouldComponentUpdate(nextProps, nextState) {
        // myTodos 뿐 아니라 loading/error 가 바뀌어도 렌더링해야
        // pending(로딩 중)·rejected(에러) 상태가 화면에 반영된다.
        return (
            this.props.myTodos !== nextProps.myTodos ||
            this.props.loading !== nextProps.loading ||
            this.props.error !== nextProps.error
        );
    }
    //HTML DOM 렌더링 후에 호출되는 lifecyle method
    componentDidMount() {
        this.props.fetchAll();
    }

    render() {
        const { myTodos, loading, error } = this.props;

        // pending: 데이터를 불러오는 중
        if (loading) {
            return <div className="todo-status">불러오는 중...</div>;
        }
        // rejected: 불러오기 실패 (재시도 버튼 제공)
        if (error) {
            return (
                <div className="todo-status todo-error">
                    <div>목록을 불러오지 못했습니다: {error}</div>
                    <button
                        className="todo-retry"
                        onClick={() => this.props.fetchAll()}
                    >
                        다시 시도
                    </button>
                </div>
            );
        }

        const todoList = myTodos.map(
            ({ id, text, checked }) => (
                <TodoItem
                    id={id}
                    text={text}
                    checked={checked}
                    key={id}
                />
            )
        );
        return (
            <div>
                {todoList}
            </div>
        );
    }
}

TodoItemList.propTypes = {
    myTodos: PropTypes.array,
    loading: PropTypes.bool,
    error: PropTypes.string,
    fetchAll : PropTypes.func
};

export default connect(
    //store에 저장된 state 객체의 todos/loading/error 를 props 로 매핑
    (state) => ({ myTodos: state.todos, loading: state.loading, error: state.error }),
    //action함수를 dispatch 하는 함수를 fetchAll 이름에 매핑
    { fetchAll: fetchAllTodos }
)(TodoItemList);