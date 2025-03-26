// import { Popover } from 'antd';
// import React from 'react';

// const CheckboxMenu = () => {
//    return(
//       <>
//       <Popover>

//       </Popover>
//       </>
//    )
// };

// export default CheckboxMenu;

import React from 'react';

import { Checkbox, Popover, icon, Button, Row, Col } from 'antd';

class CheckboxMenu extends React.Component {
  state = {
    icon: {},
    selectedItems: [],
    group: [],
  };

  componentDidMount = () => {
    if (this.props.value && this.props.value.length) {
      this.setState(
        {
          selectedItems: [...this.props.value],
        },
        () => this.checkIconFilled()
      );
    }
  };

  onChange = (selection) => {
    this.setState({ selectedItems: [...selection] }, () => {
      this.checkIconFilled();
    });

    return this.props.onChange(selection);
  };

  checkIconFilled = () => {
    if (this.state.selectedItems.length) {
      this.setState({ icon: { theme: 'filled' } });
    } else {
      this.setState({ icon: {} });
    }
  };

  checkboxRender = () => {
    const _this = this;

    const groups = this.props.options
      ?.map(function (e, i) {
        return i % 10 === 0 ? _this.props.options.slice(i, i + 10) : null;
      })
      .filter(function (e) {
        return e;
      });

    return (
      <Checkbox.Group onChange={this.onChange} value={this.state.selectedItems}>
        <Row>
          {this.sate.group?.map((label, i) => {
            return (
              <Checkbox
                key={label}
                value={label}
                style={{ display: 'block', margin: '0' }}
              >
                {label}
              </Checkbox>
            );
          })}
        </Row>
      </Checkbox.Group>
    );
  };

  render() {
    const CheckboxRender = this.checkboxRender;
    return (
      <Popover
        content={<CheckboxRender />}
        trigger='click'
        placement='bottomLeft'
      >
        <Button>
          Keywords
          {/* <Icon type='filter' {...this.state.icon} /> */}
        </Button>
      </Popover>
    );
  }
}

export default CheckboxMenu;
