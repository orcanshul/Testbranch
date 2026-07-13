using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using GeneratedApi.Services;

namespace GeneratedApi.Controllers;

public record LoginRequest(string Email, string Password);
public record RegisterRequest(string Email, string Password);

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly JwtTokenService _tokenService;

    public AuthController(JwtTokenService tokenService)
    {
        _tokenService = tokenService;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        // TODO: validate against a real user store
        var userId = Guid.NewGuid().ToString();
        var token = _tokenService.CreateToken(userId, request.Email);

        return await Task.FromResult(Ok(new
        {
            access_token = token,
            user = new { id = userId, email = request.Email }
        }));
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request)
    {
        // TODO: validate against a real user store
        var userId = Guid.NewGuid().ToString();
        var token = _tokenService.CreateToken(userId, request.Email);

        return await Task.FromResult(Ok(new
        {
            access_token = token,
            user = new { id = userId, email = request.Email }
        }));
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        return await Task.FromResult(Ok());
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<IActionResult> Me()
    {
        var userId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value
                     ?? User.FindFirst("sub")?.Value;
        var email = User.FindFirst(ClaimTypes.Email)?.Value
                    ?? User.FindFirst("email")?.Value;

        return await Task.FromResult(Ok(new { id = userId, email }));
    }
}