using System.ComponentModel.DataAnnotations.Schema;
using Task_Manager.Models;

namespace Task_Manager.DTO.Task
{
  public class TaskCreate
  {
    public int ?Id { get; set; }
    public string title { get; set; }
    public string? description { get; set; }
    public DateTime createdAt { get; set; }

    public int statusId { get; set; }
  
    public int priorityId { get; set; }


  }
}
