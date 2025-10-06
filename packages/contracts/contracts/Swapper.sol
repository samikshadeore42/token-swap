// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

interface IERC20 {
    function approve(address spender, uint256 value) external returns (bool);
    function transferFrom(address from, address to, uint256 value) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
    function allowance(address owner, address spender) external view returns (uint256);
    function decimals() external view returns (uint8);
}

interface IUniswapV2RouterLike {
    function swapExactTokensForTokens(
        uint amountIn,
        uint amountOutMin,
        address[] calldata path,
        address to,
        uint deadline
    ) external returns (uint[] memory amounts);
}

contract Swapper{
    //gas-efficient and descriptive as compared to revert strings
    error InvalidAmount();
    error AmountOutTooLow();
    error DeadlineExpired();
    error TransferFromFailed();

    //event for off-chain indexing and debugging,
    //include user,tokens,amountIn,amountOutMin, and deadline for traceability
    event Swapexecuted(
        address indexed user,
        address indexed tokenIn,
        address indexed tokenOut,
        uint256 amountIn,
        uint256 amountOutMin,
        uint256 deadline
    );

    IUniswapV2RouterLike public immutable router;

    constructor(address _router) {
        require(_router != address(0), "router=0");
        router = IUniswapV2RouterLike(_router);
    }

    function swapExactTokensForTokens(
        address tokenIn,
        address tokenOut,
        uint256 amountIn,
        uint256 amountOutMin,
        uint256 deadline
    ) external returns (uint256 amountOut) {
        if(amountIn == 0) revert InvalidAmount();
        if(block.timestamp > deadline) revert DeadlineExpired();

        if(!IERC20(tokenIn).transferFrom(msg.sender,address(this),amountIn)){
            revert TransferFromFailed();
        }

        uint256 allowance = IERC20(tokenIn).allowance(address(this), address(router));
        if (allowance <amountIn){
            IERC20(tokenIn).approve(address(router), type(uint256).max);
        }

        address[] memory path = new address[](2);
        path[0]=tokenIn;
        path[1]=tokenOut;

        uint[] memory amounts = router.swapExactTokensForTokens(
            amountIn,
            amountOutMin,
            path,
            msg.sender,
            deadline
        );

        amountOut = amounts[amounts.length - 1];
        if(amountOut < amountOutMin) revert AmountOutTooLow();

        emit Swapexecuted(msg.sender, tokenIn, tokenOut, amountIn, amountOutMin, deadline);
    }

}