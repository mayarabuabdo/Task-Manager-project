using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Task_Manager.Services;

namespace Task_Manager.Controllers
{
  [Route("api/[controller]")]
  [ApiController]
  public class StatusController(IStatusService statusService) : ControllerBase
  {
    [HttpPost("get")]
    public async  Task<IActionResult> Get() {
      return Ok(await statusService.getStatus());
    }
  }
}
