using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Task_Manager.DTO.Task;
using Task_Manager.Services;

namespace Task_Manager.Controllers
{
  [Route("api/[controller]")]
  [ApiController]
  public class TaskController(ITaskService taskService) : ControllerBase
  {
    [HttpPost("create")]
    public async Task<IActionResult> create([FromBody] TaskCreate task)
    {
      return Ok( await taskService.creatTask(task));
    }

    [HttpPut("update")]
    public async Task<IActionResult> update([FromBody] TaskCreate task)
    {
      return Ok(await taskService.UpdateTask(task));
    }

    [HttpPost("get")]
    public async Task<IActionResult> get(TaskQuery task)
    {
      return Ok(await taskService.getTask(task));
    }

    [HttpGet("getById")]
    public async Task<IActionResult> getById(int taskId)
    {
      return Ok(await taskService.getById(taskId));
    }

    [HttpDelete("delete")]
    public async Task<IActionResult> delete(int taskId)
    {
      return Ok(await taskService.deleteTask(taskId));
    }
  }
}
