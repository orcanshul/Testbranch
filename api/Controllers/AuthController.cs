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
    public Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        // TODO: validate against a real user store
        var userId = DeriveUserId(request.Email);
        var token = _tokenService.CreateToken(userId, request.Email);

        return Task.FromResult<IActionResult>(Ok(new
        {
            access_token = token,
            user = new { id = userId, email = request.Email }
        }));
    }

    [HttpPost("register")]
    public Task<IActionResult> Register([FromBody] RegisterRequest request)
    {
        // TODO: validate against a real user store
        var userId = DeriveUserId(request.Email);
        var token = _tokenService.CreateToken(userId, request.Email);

        return Task.FromResult<IActionResult>(Ok(new
        {
            access_token = token,
            user = new { id = userId, email = request.Email }
        }));
    }

    [HttpPost("logout")]
    public Task<IActionResult> Logout()
    {
        return Task.FromResult<IActionResult>(Ok());
    }

    [Authorize]
    [HttpGet("me")]
    public Task<IActionResult> Me()
    {
        var id = User.FindFirst(ClaimTypes.NameIdentifier)?.Value
                 ?? User.FindFirst("sub")?.Value;
        var email = User.FindFirst(ClaimTypes.Email)?.Value
                    ?? User.FindFirst("email")?.Value;

        return Task.FromResult<IActionResult>(Ok(new { id, email }));
    }

    private static string DeriveUserId(string email)
    {
        return new Guid(System.Security.Cryptography.MD5.HashData(
            System.Text.Encoding.UTF8.GetBytes(email.ToLowerInvariant()))).ToString();
    }
}