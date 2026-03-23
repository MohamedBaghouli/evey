
import PropTypes from "prop-types";

const ContainerUI = ({ children, className = "", ...props }) => {
  return (
    <div className={`container-ui ${className}`} {...props}>
      {children}
    </div>
  );
};

ContainerUI.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default ContainerUI;
