using Task_Manager.Models;
using Task_Manager.DTO;
using Task_Manager.DTO.Task;
using Microsoft.EntityFrameworkCore;
namespace Task_Manager.Services
{
  public class PriorityService(AppDBContext context) : IPriorityService
  {


    public async Task<APIResponse> getPriority()
    {
      try
      {
        var priorities = context.priority.ToList();
        return new APIResponse
        {
          Success = true,
          StatusCode = 200,
          Data = priorities
        };
      }
      catch (Exception ex)
      {
        return new APIResponse
        {
          Success = false,
          StatusCode = 500,
          Error = "error happen while get data "
        };
      }

    }

  }
}
