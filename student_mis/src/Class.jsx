import React from 'react';
import { createRoot } from 'react-dom/client'

class Car extends React.Component {
    constructor(props) {
    super(props);
    this.state = {color: "red"};
    this.state = {
      brand: "Ford",
      model: "Mustang",
      color: "red",
      year: 1964
    };
  }
  componentDidMount() {
    setTimeout(() => {
      this.setState({favoritecolor: "yellow"})
    }, 1000)
  }
  static getDerivedStateFromProps(props, state) {
    return {favoritecolor: props.favcol };
  }
  changeColor = () => {
    this.setState({color: "blue"});
  }
  static getDerivedStateFromProps(props, state) {
    return {favoritecolor: props.favcol };
  }
  render() {
    <>
    return <h2>Hi, I am a{this.state.color} Car!</h2>;
    return <h2>I am a {this.props.model}!</h2>;
    <h1>My Favorite Color is {this.state.favoritecolor}</h1>
    <h1>This is the content of the Header component</h1>
    </>
    return <h2>Hi, I am a{this.state.color} Car!</h2>;
  }
}

class Garage extends React.Component {
    render() {
        return (
            <div>
                <h1>Who lives in my Garage?</h1>
                <p>
          It is a {this.state.color}
          {this.state.model}
          from {this.state.year}.
        </p>
                <Car />
            </div>
        );
    }
}

createRoot(document.getElementById('root')).render(
  <Car color="red"/>
);
